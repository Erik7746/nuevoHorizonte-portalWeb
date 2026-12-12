import { useState } from "react";
import { localTime, money, useResource } from "./api.js";
import { Notice } from "./layout.jsx";

const paymentLabels = {
  PENDIENTE: "Pendiente",
  PAGADO: "Pagado",
  RECHAZADO: "Rechazado",
};

export function GroupStudents({ groupId }) {
  const [revision, setRevision] = useState(0);
  const { data, error } = useResource(
    `/gestion/grupos/${groupId}/estudiantes`,
    revision,
    15000,
  );
  if (error)
    return (
      <>
        <Notice error>{error.message}</Notice>
        <button className="btn outline small" onClick={() => setRevision((n) => n + 1)}>
          Reintentar
        </button>
      </>
    );
  if (!data) return <Notice>Cargando estudiantes…</Notice>;

  return (
    <>
      <StudentList
        title="Matrículas confirmadas"
        students={data.filter(({ state }) => state === "CONFIRMADA")}
        empty="Este grupo aún no tiene matrículas confirmadas."
      />
      <StudentList
        title="Reservas vigentes"
        students={data.filter(({ state }) => state === "RESERVADA")}
        empty="Este grupo no tiene reservas vigentes."
      />
    </>
  );
}

function StudentList({ title, students, empty }) {
  return (
    <section className="group-student-list">
      <h3>{title} ({students.length})</h3>
      {students.length === 0 ? (
        <p>{empty}</p>
      ) : (
        <div className="group-student-table" role="region" aria-label={title} tabIndex={0}>
          <table aria-label={title}>
            <thead>
              <tr>
                <th scope="col">Estudiante</th>
                <th scope="col">Contacto</th>
                <th scope="col">Matrícula</th>
                <th scope="col">Pago</th>
                <th scope="col">Fechas (Lima)</th>
              </tr>
            </thead>
            <tbody>
              {students.map(({ id, user, area, payment, state, createdAt, expiresAt }) => (
                <tr key={id}>
                  <th scope="row">
                    {user.name} {user.surname}
                    <small>DNI {user.dni || "sin registrar"}</small>
                  </th>
                  <td>
                    {user.email}
                    {user.phone && <small>{user.phone}</small>}
                  </td>
                  <td>
                    {area}
                    <small>Código {id}</small>
                  </td>
                  <td>
                    {payment ? `${money(payment.amount)} · ${paymentLabels[payment.state] ?? payment.state}` : "Sin cargo registrado"}
                  </td>
                  <td>
                    <small>Registro {localTime(createdAt)}</small>
                    {state === "RESERVADA" && <small>Vence {localTime(expiresAt)}</small>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
