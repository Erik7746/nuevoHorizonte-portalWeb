      # Roles y permisos

Cada cuenta tiene un rol. La autorización combina rol, sede, asignación docente o propiedad del registro. **Gestión** consiste en una misma zona de navegación con módulos disponibles según permisos. Los perfiles de Docente y Estudiante tienen sus propios paneles.

| Rol | Inicio | Alcance |
| --- | --- | --- |
| Administrador | `/gestion` | Toda la academia. Gestiona cuentas y asignaciones, configuración institucional, informes globales, excepciones financieras y auditoría. |
| Personal administrativo | `/gestion` | Sedes asignadas. Admisión, estudiantes, matrículas, caja, revisión de transferencias, consultas e informes operativos. |
| Coordinador académico | `/gestion` | Sedes asignadas. Oferta, cursos y grupos, aulas, horarios, asignación docente, asistencia, comunicados e informes académicos. |
| Docente | `/docente` | Sus cargas y sesiones. Horario, estudiantes asignados, registro de asistencia y comunicados dirigidos a sus asignaciones. |
| Estudiante | `/estudiante` | Su perfil, matrículas, pagos, documentos, horario, asistencia y comunicados aplicables. |

## Matriz operativa

| Acción | Administrador | Personal administrativo | Coordinador académico | Docente | Estudiante |
| --- | --- | --- | --- | --- | --- |
| Dar de alta cuentas internas y asignar roles o sedes | Gestiona | — | — | — | — |
| Configurar periodos, áreas, sedes, pagos y contenido público | Gestiona | Consulta operativa | Consulta académica | — | Consulta pública |
| Configurar oferta, cursos, grupos, horarios, aulas y cargas docentes | Gestiona | Consulta por sede | Gestiona por sede | Consulta sus asignaciones | Consulta catálogo público y horario propio |
| Registrar estudiante y rectificar identidad | Gestiona | Tramita por sede | Consulta datos académicos mínimos | Consulta lista mínima asignada | Edita campos habilitados de su perfil |
| Reservar y dar seguimiento a matrícula | Gestiona | Tramita por sede | Consulta su ámbito académico | — | Tramita la propia |
| Cambiar de grupo bajo solicitud | Autoriza excepciones con motivo | Registra y ejecuta en la sede de origen después de aprobación | Revisa y aprueba en la sede de destino | Consulta nuevas asignaciones | Solicita cambio para su matrícula confirmada |
| Registrar caja o resolver transferencia | Gestiona | Gestiona por sede | — | — | Elige método y aporta evidencia propia |
| Anular matrícula confirmada o conciliar pago tardío, duplicado o no aplicado | Autoriza y resuelve con motivo | Reporta e inicia trámite | Consulta resultado académico en su ámbito | — | Consulta el estado propio |
| Registrar asistencia y rotular sesión realizada | Supervisa | — | Supervisa y rectifica | Gestiona sus sesiones | Consulta la propia |
| Publicar comunicados académicos | Gestiona | Consulta por sede | Gestiona por sede | Consulta por carga | Consulta según matrícula |
| Atender consultas públicas | Gestiona | Atiende por sede | — | — | Envía consultas |
| Exportar reportes | Global | Operativos por sede | Académicos por sede | — | Descarga sus documentos |
| Ver auditoría institucional | Consulta | Consulta la trazabilidad de trámites que atiende | Consulta la trazabilidad académica de su sede | Consulta sus registros | Consulta movimientos propios en el portal |

## Límites de acceso

1. Personal administrativo y Coordinador académico tienen una o más sedes asignadas. El contexto de sede elegido en pantalla limita la vista. El servidor cruza la sede de cada registro, aunque se llegue por una URL, descarga o identificador.
2. El catálogo general de la academia es público. Los datos privados de una persona solo se ven por motivo de operación, propiedad o asignación. La lista docente usa nombre y código, sin datos de contacto ni información de pagos.
3. Si un traslado cruza sedes o se solicita después del inicio de clases, el Administrador lo autoriza antes de la aprobación de Coordinación. El personal de la sede de origen ejecuta el trámite autorizado por el servidor. El acceso sigue limitado a los datos necesarios para ese traslado.
4. Al retirar un rol, sede o asignación, el servidor vuelve a calcular las capacidades para cada operación. Las operaciones históricas conservan su actor de auditoría.
5. Los reportes exportados se filtran en el servidor. Sus enlaces se protegen con la misma autorización de la vista y se invalidan al revocar acceso.

[Mapa de páginas y navegación](../mapa-web.md) · [Documentación de cuentas](02-cuentas-y-panel-estudiante.md)
