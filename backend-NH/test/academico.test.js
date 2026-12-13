import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { test } from "node:test";
import bcrypt from "bcryptjs";
import { db } from "../src/db.js";

test(
  "Coordinación gestiona la oferta por sede y valida los cruces de horarios",
  { skip: process.env.TEST_PORTAL !== "1" },
  async (t) => {
    assert.notEqual(process.env.NODE_ENV, "production");
    const run = randomUUID();
    const origin = process.env.WEB_ORIGIN;
    const academic = "/gestion/academico";
    const campusId = "qa-academico-" + run;
    const otherCampusId = "qa-academico-otra-" + run;
    const campusIds = { in: [campusId, otherCampusId] };
    const slug = "qa-academico-" + run;
    const otherSlug = "qa-academico-otra-" + run;
    const overlappingSlug = "qa-academico-solapado-" + run;
    const cycleIds = { in: [slug, otherSlug, overlappingSlug] };
    const userIds = [];
    const password = randomUUID();
    const passwordHash = await bcrypt.hash(password, 12);
    t.after(async () => {
      const enrolled = { group: { campusId: campusIds } };
      await db.payment.deleteMany({ where: { enrollment: enrolled } });
      await db.enrollment.deleteMany({ where: enrolled });
      await db.draft.deleteMany({ where: { userId: { in: userIds } } });
      await db.scheduleBlock.deleteMany({ where: { group: { campusId: campusIds } } });
      await db.studyGroup.deleteMany({ where: { campusId: campusIds } });
      await db.cycleCourse.deleteMany({ where: { cycleId: cycleIds } });
      await db.cycle.deleteMany({ where: { slug: cycleIds } });
      await db.classroom.deleteMany({ where: { campusId: campusIds } });
      await db.course.deleteMany({ where: { campusId: campusIds } });
      await db.staffScope.deleteMany({ where: { userId: { in: userIds } } });
      await db.user.deleteMany({ where: { id: { in: userIds } } });
      await db.campus.deleteMany({ where: { id: campusIds } });
      await db.$disconnect();
    });
    await db.campus.createMany({
      data: [
        { id: campusId, name: "Sede académica QA", address: "Avenida QA 1", hours: "08:00 a 18:00" },
        { id: otherCampusId, name: "Otra sede académica QA", address: "Avenida QA 2", hours: "08:00 a 18:00" },
      ],
    });

    async function call(method, path, cookie, body, headers = {}) {
      const response = await fetch(origin + "/api/v1" + path, {
        method,
        headers: {
          "X-Portal-Request": "web",
          "Content-Type": "application/json",
          ...(cookie ? { Cookie: cookie } : {}),
          ...headers,
        },
        body: body === undefined ? undefined : JSON.stringify(body),
      });
      return {
        status: response.status,
        data: response.status === 204 ? null : await response.json(),
        cookie: response.headers.getSetCookie()[0]?.split(";")[0],
      };
    }

    async function expect(status, method, path, cookie, body) {
      const result = await call(method, path, cookie, body);
      assert.equal(result.status, status, `${method} ${path}: ${JSON.stringify(result.data)}`);
      return result.data;
    }

    async function session(alias, role, assignedCampusId) {
      const user = await db.user.create({
        data: {
          email: `${alias}-${run}@example.test`,
          role,
          name: alias,
          surname: "QA",
          passwordHash,
          verifiedAt: new Date(),
          ...(role === "ESTUDIANTE" ? { school: "Colegio QA", birthday: new Date("2000-01-01"), acceptedTerms: "v1" } : {}),
          ...(assignedCampusId ? { scopes: { create: { campusId: assignedCampusId } } } : {}),
        },
      });
      userIds.push(user.id);
      const login = await call("POST", "/auth/sesion", null, { identifier: user.email, password });
      assert.equal(login.status, 200);
      assert.ok(login.cookie);
      return { id: user.id, cookie: login.cookie };
    }

    const coordinator = await session("coordinacion", "COORDINADOR_ACADEMICO", campusId);
    const otherCoordinator = await session("otra-coordinacion", "COORDINADOR_ACADEMICO", otherCampusId);
    const teacher = await session("docente", "DOCENTE");
    const otherTeacher = await session("otro-docente", "DOCENTE");
    const office = await session("oficina", "PERSONAL_ADMINISTRATIVO", campusId);
    const token = coordinator.cookie;
    const otherToken = otherCoordinator.cookie;

    await expect(401, "GET", academic);
    await expect(403, "GET", academic, office.cookie);
    await expect(403, "GET", academic, teacher.cookie);
    const empty = await expect(200, "GET", academic, token);
    assert.deepEqual(empty.campuses.map(({ id }) => id), [campusId]);
    assert.deepEqual(empty.groups, []);

    const courseBody = {
      campusId,
      name: "Álgebra QA",
      active: true,
      teacherIds: [teacher.id, otherTeacher.id],
    };
    await expect(422, "POST", academic + "/cursos", token, {
      ...courseBody,
      teacherIds: [office.id],
    });
    const course = await expect(201, "POST", academic + "/cursos", token, courseBody);
    assert.deepEqual(new Set(course.teacherIds), new Set(courseBody.teacherIds));
    const editedCourse = { campusId, name: "Álgebra aplicada QA", active: true };
    await expect(200, "PATCH", `${academic}/cursos/${course.id}`, token, editedCourse);
    const secondCourse = await expect(201, "POST", academic + "/cursos", token, {
      ...courseBody,
      name: "Geometría QA",
      teacherIds: [],
    });
    const secondCoursePath = `${academic}/cursos/${secondCourse.id}`;
    const updatedSecondCourse = await expect(200, "PATCH", secondCoursePath, token, {
      campusId,
      name: "Geometría QA",
      active: true,
      teacherIds: [otherTeacher.id],
    });
    assert.deepEqual(updatedSecondCourse.teacherIds, [otherTeacher.id]);
    await expect(403, "POST", academic + "/cursos", otherToken, courseBody);
    await expect(404, "PATCH", `${academic}/cursos/${course.id}`, otherToken, editedCourse);

    const roomBody = { campusId, name: "Aula QA 1", capacity: 25, active: true };
    const room = await expect(201, "POST", academic + "/aulas", token, roomBody);
    await expect(200, "PATCH", `${academic}/aulas/${room.id}`, token, { ...roomBody, capacity: 30 });
    const secondRoom = await expect(201, "POST", academic + "/aulas", token, { ...roomBody, name: "Aula QA 2" });
    const remoteRoom = await expect(201, "POST", academic + "/aulas", otherToken, { ...roomBody, campusId: otherCampusId });
    const remoteCourse = await expect(201, "POST", academic + "/cursos", otherToken, { ...courseBody, campusId: otherCampusId });

    const now = Date.now();
    const dateFromToday = (days) => new Date(now + days * 86400000).toISOString().slice(0, 10);
    const cycleBody = {
      campusId,
      slug,
      name: "Ciclo QA",
      period: "QA-" + run,
      summary: "Oferta temporal para validar la coordinación académica.",
      weeks: 4,
      start: dateFromToday(7),
      end: dateFromToday(34),
      opens: dateFromToday(-1) + "T05:00:00Z",
      closes: dateFromToday(6) + "T05:00:00Z",
      tuition: "100.00",
      priceUnit: "ciclo completo",
      fee: "50.00",
      areas: ["Ingenierías"],
      courseIds: [course.id, secondCourse.id],
      universities: [],
      published: false,
    };
    await expect(201, "POST", academic + "/ciclos", token, cycleBody);
    await expect(404, "GET", "/publico/ciclos/" + slug);
    await expect(201, "POST", academic + "/ciclos", otherToken, {
      ...cycleBody,
      campusId: otherCampusId,
      slug: otherSlug,
      courseIds: [remoteCourse.id],
    });

    const firstBlock = { courseId: course.id, roomId: room.id, teacherId: teacher.id, days: [1, 3], fromMin: 480, untilMin: 540 };
    const secondBlock = { courseId: secondCourse.id, roomId: secondRoom.id, teacherId: otherTeacher.id, days: [1, 3], fromMin: 540, untilMin: 600 };
    const groupBody = { cycleId: slug, campusId, name: "Grupo QA", shift: "Mañana", capacity: 20, schedules: [firstBlock, secondBlock] };
    await expect(422, "POST", academic + "/grupos", token, {
      ...groupBody,
      schedules: [firstBlock, { ...secondBlock, teacherId: teacher.id }],
    });
    await expect(409, "POST", academic + "/grupos", token, {
      ...groupBody,
      schedules: [firstBlock, { ...secondBlock, fromMin: 530 }],
    });
    const group = await expect(201, "POST", academic + "/grupos", token, groupBody);
    const groupPath = `${academic}/grupos/${group.id}`;
    await expect(404, "PATCH", groupPath, otherToken, groupBody);
    await expect(422, "PATCH", groupPath, token, {
      ...groupBody,
      schedules: [firstBlock, { ...secondBlock, teacherId: teacher.id }],
    });
    await expect(409, "PATCH", `${academic}/cursos/${course.id}`, token, {
      ...editedCourse,
      teacherIds: [otherTeacher.id],
    });

    const roomConflict = await expect(409, "POST", academic + "/grupos", token, {
      ...groupBody,
      name: "Cruce de aula QA",
      schedules: [{ ...firstBlock, teacherId: otherTeacher.id, days: [1], fromMin: 515, untilMin: 540 }],
    });
    assert.match(roomConflict.message, /Aula QA 1.*Grupo QA del Ciclo QA.*08:00 a 09:00/);

    await db.studyGroup.create({ data: {
      campusId, cycleId: slug, name: "Grupo con horario general QA", shift: "Mañana",
      room: secondRoom.name, days: [5], fromMin: 450, untilMin: 750, capacity: 20, roomCapacity: 25,
    } });
    const legacyConflict = await expect(409, "POST", academic + "/grupos", token, {
      ...groupBody,
      name: "Cruce con horario general QA",
      schedules: [{ ...firstBlock, roomId: secondRoom.id, days: [5], fromMin: 630, untilMin: 690 }],
    });
    assert.match(legacyConflict.message, /Aula QA 2.*Grupo con horario general QA del Ciclo QA.*07:30 a 12:30/);

    await expect(409, "POST", academic + "/grupos", otherToken, {
      ...groupBody,
      cycleId: otherSlug,
      campusId: otherCampusId,
      name: "Cruce de docente en otra sede QA",
      schedules: [{ ...firstBlock, courseId: remoteCourse.id, roomId: remoteRoom.id }],
    });
    await expect(201, "POST", academic + "/grupos", token, {
      ...groupBody,
      name: "Grupo contiguo QA",
      schedules: [{ ...firstBlock, fromMin: 540, untilMin: 600 }],
    });
    const concurrent = await Promise.all(
      ["Grupo concurrente A QA", "Grupo concurrente B QA"].map((name) =>
        call("POST", academic + "/grupos", token, {
          ...groupBody,
          name,
          schedules: [{ ...firstBlock, days: [5], fromMin: 720, untilMin: 780 }],
        }),
      ),
    );
    assert.deepEqual(concurrent.map(({ status }) => status).sort(), [201, 409]);

    const editedGroup = {
      ...groupBody,
      name: "Grupo editado QA",
      schedules: [
        { ...firstBlock, days: [1] },
        { ...firstBlock, days: [3], fromMin: 420, untilMin: 480 },
        { ...secondBlock, days: [2, 4], fromMin: 600, untilMin: 660 },
      ],
    };
    await expect(200, "PATCH", groupPath, token, editedGroup);
    await expect(200, "PATCH", `${academic}/ciclos/${slug}`, token, { ...cycleBody, published: true });
    const catalog = await expect(200, "GET", "/publico/ciclos/" + slug);
    assert.ok(catalog.courses.includes(editedCourse.name));
    const publicGroup = catalog.groups.find(({ id }) => id === group.id);
    assert.equal(publicGroup.name, editedGroup.name);
    assert.equal(publicGroup.available, groupBody.capacity);
    assert.deepEqual(
      [...new Set(publicGroup.schedules.map(({ course }) => course.name))].sort(),
      [editedCourse.name, "Geometría QA"].sort(),
    );
    assert.ok(publicGroup.schedules.every(({ teacherId }) => teacherId === undefined));

    const panel = await expect(200, "GET", academic, token);
    assert.ok(panel.cycles.find(({ slug: id }) => id === slug)?.published);
    assert.equal(panel.cycles.some(({ slug: id }) => id === otherSlug), false);
    const savedCourse = panel.courses.find(({ id }) => id === course.id);
    assert.equal(savedCourse.name, editedCourse.name);
    assert.deepEqual(new Set(savedCourse.teacherIds), new Set(courseBody.teacherIds));
    assert.deepEqual(panel.courses.find(({ id }) => id === secondCourse.id).teacherIds, [otherTeacher.id]);
    assert.equal(panel.courses.some(({ id }) => id === remoteCourse.id), false);
    assert.ok(panel.rooms.some(({ id, capacity }) => id === room.id && capacity === 30));
    assert.ok(panel.teachers.some(({ id }) => id === teacher.id));
    const saved = panel.groups.find(({ id }) => id === group.id);
    assert.equal(saved.name, editedGroup.name);
    assert.equal(saved.schedules.length, 3);
    assert.deepEqual(
      saved.schedules
        .filter(({ courseId }) => courseId === course.id)
        .map(({ days, fromMin }) => [days, fromMin])
        .sort(([left], [right]) => left[0] - right[0]),
      [[[1], 480], [[3], 420]],
    );
    assert.ok(saved.schedules.some(({ teacherId, fromMin }) => teacherId === otherTeacher.id && fromMin === 600));

    const agenda = await expect(200, "GET", "/docente/agenda", otherTeacher.cookie);
    const teachingGroup = agenda.find(({ id }) => id === group.id);
    assert.equal(teachingGroup?.name, editedGroup.name);
    assert.deepEqual(
      teachingGroup.schedules.map(({ course, fromMin }) => [course.name, fromMin]),
      [["Geometría QA", 600]],
    );

    const overlappingCycle = {
      ...cycleBody,
      name: "Ciclo con bloque coincidente QA",
      slug: overlappingSlug,
      period: cycleBody.period + "-II",
    };
    await expect(201, "POST", academic + "/ciclos", token, overlappingCycle);
    const overlappingGroupBody = {
      ...groupBody,
      cycleId: overlappingSlug,
      name: "Grupo con bloque coincidente QA",
      schedules: [
        { ...firstBlock, days: [2], fromMin: 420, untilMin: 480 },
        { ...firstBlock, days: [2], fromMin: 630, untilMin: 690 },
      ],
    };
    const overlappingGroup = await expect(201, "POST", academic + "/grupos", token, overlappingGroupBody);
    await expect(200, "PATCH", `${academic}/ciclos/${overlappingSlug}`, token, {
      ...overlappingCycle,
      published: true,
    });
    const student = await session("estudiante", "ESTUDIANTE");
    const reserve = (cycle, groupId) => call(
      "POST", "/estudiante/matriculas", student.cookie, {
        period: cycle.period,
        cycle: cycle.slug,
        area: "Ingenierías",
        groupId,
        fee: "50.00",
        accepted: true,
      }, { "Idempotency-Key": randomUUID() },
    );
    const first = await reserve(cycleBody, group.id);
    assert.equal(first.status, 201, JSON.stringify(first.data));
    const overlapping = await reserve(overlappingCycle, overlappingGroup.id);
    assert.equal(overlapping.status, 409, JSON.stringify(overlapping.data));
    assert.match(overlapping.data.message, /horario/i);

    const overlappingGroupPath = `${academic}/grupos/${overlappingGroup.id}`;
    await expect(200, "PATCH", overlappingGroupPath, token, {
      ...overlappingGroupBody,
      schedules: [
        overlappingGroupBody.schedules[0],
        { ...overlappingGroupBody.schedules[1], fromMin: 660, untilMin: 720 },
      ],
    });
    const contiguous = await reserve(overlappingCycle, overlappingGroup.id);
    assert.equal(contiguous.status, 201, JSON.stringify(contiguous.data));
    await expect(409, "PATCH", overlappingGroupPath, token, overlappingGroupBody);
    const afterRejectedEdit = await expect(200, "GET", academic, token);
    const stillContiguous = afterRejectedEdit.groups.find(({ id }) => id === overlappingGroup.id);
    assert.ok(stillContiguous.schedules.some(({ fromMin }) => fromMin === 660));
    assert.equal(stillContiguous.available, overlappingGroupBody.capacity - 1);

    const sharedGroup = await db.studyGroup.create({ data: {
      campusId: otherCampusId, cycleId: slug, name: "Grupo histórico QA", shift: "Mañana",
      room: remoteRoom.name, days: [5], fromMin: 480, untilMin: 540, capacity: 20, roomCapacity: 25,
    } });
    await db.cycle.update({
      where: { slug },
      data: { campusId: null, courseLinks: { create: { courseId: remoteCourse.id } } },
    });
    const updatedCycle = { ...cycleBody, name: "Ciclo de una sede operativa QA", published: true };
    await expect(403, "PATCH", `${academic}/ciclos/${slug}`, token, updatedCycle);

    await db.campus.update({ where: { id: otherCampusId }, data: { active: false } });
    const publicCampuses = await expect(200, "GET", "/publico/sedes");
    assert.ok(publicCampuses.every(({ id }) => id !== otherCampusId));
    const publicCycle = await expect(200, "GET", "/publico/ciclos/" + slug);
    assert.ok(publicCycle.groups.every(({ campusId: site }) => site === campusId));
    const inactiveSelection = await reserve(cycleBody, sharedGroup.id);
    assert.equal(inactiveSelection.status, 409);
    assert.match(inactiveSelection.data.message, /ya no admite reservas/);
    const singleCampus = await expect(200, "GET", academic, token);
    assert.ok(singleCampus.cycles.find(({ slug: id }) => id === slug)?.editable);
    const parkedCampus = await expect(200, "GET", academic, otherToken);
    assert.deepEqual(parkedCampus.campuses, []);
    await expect(200, "PATCH", `${academic}/ciclos/${slug}`, token, updatedCycle);
    assert.ok(await db.cycleCourse.findUnique({ where: { cycleId_courseId: { cycleId: slug, courseId: remoteCourse.id } } }));
  },
);
