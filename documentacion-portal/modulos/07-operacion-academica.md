# Coordinación académica y docencia

Este módulo transforma la oferta publicada en horarios, sesiones, asignaciones y asistencia. Los paneles de Coordinador académico y Docente incorporan funciones que el prototipo muestra indirectamente mediante grupos, cursos, docentes y calendario del estudiante.

## Coordinador académico

- El inicio de Gestión muestra el periodo y las sedes asignadas, grupos vigentes, cupos, sesiones sin docente o con conflicto y asistencia pendiente. El selector de sede muestra únicamente su ámbito.
- En **Ciclos y cursos** organiza la oferta de su sede, asigna cursos por área y define la carga semanal. El catálogo institucional de áreas, periodos y sedes viene del Administrador. Una edición de la oferta ya publicada conserva el historial de decisiones y aparece en las secciones públicas al guardar la publicación autorizada.
- En **Horarios y grupos** organiza fecha, aula, turno, capacidad, docente y curso. El sistema identifica cruces de aula, docente o grupo considerando días, hora de inicio y fin y fechas de vigencia. Horarios contiguos sin solapamiento son válidos. Cada cambio futuro propaga el calendario y preserva las sesiones realizadas.
- En **Asistencia** consulta el estado por grupo, curso y fecha. Puede rectificar una sesión de su sede con motivo auditado. Es responsable de resolver la falta de asignación o sesiones sin asistencia y de aprobar los cambios de grupo que tramita Personal administrativo.
- En **Comunicados** crea un borrador con título, mensaje, audiencia y fechas. Publica para una sede, ciclo dentro de su sede o grupo determinado. Un comunicado empieza a mostrarse a partir de la fecha de publicación y se retira al vencer o archivarse. El estudiante lo ve según la matrícula vinculada. El docente lo ve según las cargas asignadas.

## Docente

| Vista | Información y acciones |
| --- | --- |
| Inicio docente | Sesiones de hoy y próximas, avisos y pendientes de asistencia de sus asignaciones. |
| Mi horario | Vista diaria y semanal con sede, aula, turno, curso y grupo. Los cambios futuros aparecen al consultar. |
| Mis grupos | Listas de estudiantes matriculados en sus asignaciones. Muestra nombres y código de alumno. |
| Sesión y asistencia | Sesión con fecha, rango horario, grupo y docentes. Permite marcar la asistencia y consultar el historial autorizado. |

- El docente marca **Presente**, **Tardanza**, **Ausente** o **Justificada**. La justificación exige observación. Una lista sin registrar muestra los alumnos como pendientes de marcar.
- La sesión programada puede registrar asistencia desde el inicio programado. Al guardar el registro completo pasa a **Realizada**. El docente puede corregir sus marcas hasta 24 horas después del fin programado. El Coordinador puede corregir después, con motivo, en su ámbito. Una sesión cancelada queda en el calendario con su motivo y carece de registro de asistencia.
- La lista de una sesión se construye con las matrículas confirmadas pertenecientes al grupo al inicio de la sesión. Un traslado futuro no elimina marcas anteriores ni incorpora al estudiante al histórico de su nuevo grupo.
- La vista docente muestra la información académica mínima de sus grupos autorizados. La gestión de contactos, caja, comprobantes y edición de datos personales corresponde a sus áreas.

## Estudiante matriculado

El horario se calcula a partir de su grupo y trae las sesiones de la semana. Muestra curso, aula, docente, fecha, hora y cambios que afecten sus sesiones. El estudiante puede consultar y descargar su horario, ver sus propias marcas de asistencia publicadas y consultar comunicados vigentes. Un horario histórico se mantiene asociado a la matrícula correspondiente.

## Criterios de aceptación

- Dos sesiones que solapan el mismo docente, aula o grupo se bloquean en el servidor. Sesiones contiguas o en fechas distintas pueden publicarse.
- Un docente puede registrar una sesión asignada dentro de su ventana. Una petición directa sobre otro grupo recibe una denegación y una sesión cancelada no admite registro.
- Un cambio de aula futuro llega a los paneles de estudiante y docente. Una asistencia ya registrada conserva sus datos históricos.
- Un comunicado de grupo es visible para sus destinatarios mientras esté vigente. Un estudiante ajeno al grupo no puede consultarlo.
