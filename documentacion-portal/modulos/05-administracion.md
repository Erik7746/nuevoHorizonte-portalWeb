# Administración

El espacio interno agrupa la operación de admisión, caja y coordinación. El menú y las acciones se ajustan al rol. El selector de sede, ciclo o periodo filtra los registros dentro del alcance que autoriza el servidor. El Docente trabaja en su panel docente y el Estudiante en su intranet. [Matriz de permisos](08-roles-y-permisos.md)

| Sección | Función | Referencia visual |
| --- | --- | --- |
| Inicio interno | Muestra indicadores, ocupación y trabajo pendiente según el rol. | [12 · Dashboard](../pantallas/12-admin-dashboard.md) |
| Estudiantes | Busca, registra, corrige y consulta perfiles e historial. | [13 · Estudiantes](../pantallas/13-admin-estudiantes.md) |
| Ciclos y cursos | Mantiene catálogo, precios, programas y calendario de oferta. | [14 · Ciclos y cursos](../pantallas/14-admin-ciclos-cursos.md), [15 · Nuevo ciclo](../pantallas/15-admin-nuevo-ciclo.md) |
| Horarios y vacantes | Configura grupos, asignaciones de aulas, docentes, horarios y cupos. | [16 · Horarios y vacantes](../pantallas/16-admin-horarios-vacantes.md) |
| Matrículas | Registra altas manuales, consulta expedientes y tramita cambios o anulaciones. | [17 · Matrículas](../pantallas/17-admin-matriculas.md) |
| Pagos y caja | Revisa comprobantes, registra cobros presenciales, concilia y atiende incidencias. | [Reglas de pagos](04-pagos.md) |
| Sedes y aulas | Mantiene direcciones, atención, aforo y equipamiento. | [23 · Sedes y aulas](../pantallas/23-admin-sedes-aulas.md) |
| Informes y reportes | Atiende consultas y exporta datos según permisos. | [24 · Informes y reportes](../pantallas/24-admin-informes-reportes.md) |
| Usuarios y auditoría | Administra cuentas internas, roles, accesos y bitácora. | Funcionalidad nueva |

## Acciones por rol

| Rol | Alcance y acciones |
| --- | --- |
| Administrador | Todas las sedes. Crea cuentas internas, asigna roles y ámbitos, gestiona sedes, datos maestros, configuración financiera e integraciones. Revisa informes globales, auditoría y aprobaciones extraordinarias. |
| Personal administrativo | Sedes asignadas. Registra estudiantes, tramita matrículas y traslados, recibe cobros y revisa transferencias según permisos operativos, atiende consultas y genera reportes de su sede. Consulta grupos, aulas y cupos para orientar el alta. |
| Coordinador académico | Sedes asignadas. Administra oferta académica, aulas, horarios, grupos, asignaciones docentes y capacidad. Aprueba traslados de destino, supervisa asistencia y gestiona comunicados y recursos académicos del alcance autorizado. |
| Docente | Grupos y cargas asignados. Accede a su agenda, lista mínima y asistencia en el [espacio académico](07-operacion-academica.md). |
| Estudiante | Accede a su matrícula, perfil, pagos y agenda en su [intranet](02-cuentas-y-panel-estudiante.md). |

Una cuenta tiene un rol. Las operaciones financieras sensibles, la administración de cuentas y los cambios de datos requieren permisos comprobados por el backend. Una acción que excede una sede se resuelve mediante el flujo de aprobación correspondiente.

## Dashboard

- Filtros por sede, ciclo y periodo. El dashboard se abre con el periodo vigente por defecto y refleja solo el alcance del usuario.
- Estudiantes registrados cuenta perfiles únicos creados en el rango. Matrículas confirmadas cuenta inscripciones en estado **CONFIRMADA**. Reservas vigentes se muestran como indicador separado. La ocupación por grupo suma confirmadas y reservas vigentes, y las vacantes libres se calculan sobre su capacidad vendible.
- Se considera casi lleno un grupo con ocupación del 90 % o más y alguna vacante. Los grupos agotados se presentan por separado. Las matrículas por turno se agregan por el grupo vigente y muestran el total real.
- Cada tarjeta lleva al listado correspondiente con el mismo filtro. El panel incluye últimas matrículas, comprobantes pendientes y consultas nuevas según el permiso del usuario.

## Estudiantes y cuentas internas

- Busca por nombre, DNI o correo. Filtra por sede, ciclo, área y estado de matrícula. El detalle muestra perfil, contacto, apoderado, historial académico y, para los perfiles autorizados, pagos. El listado indica total, permite ordenar y pagina 25 registros por defecto.
- El alta presencial usa los mismos datos y reglas que el registro público. Busca identificadores existentes antes de crear el perfil y reutiliza el registro hallado. La invitación de activación se vincula al mismo DNI y el estudiante elige su contraseña al activarla.
- La corrección de identidad requiere motivo y queda auditada. Desactivar una cuenta revoca el acceso y conserva su historial. Los perfiles internos se crean mediante invitación y sus permisos revocados se aplican desde la siguiente petición.
- Los listados solo muestran las columnas necesarias para la operación. Las exportaciones de registros personales requieren un permiso explícito y registran actor, filtros y fecha de generación.

## Ciclos, cursos, grupos y aulas

- El ciclo tiene nombre, código, periodo, descripción, fechas de clases, ventana de admisión, áreas, costos e indicación de publicación. El plan asigna cursos, área y carga semanal. El docente se asigna al bloque del grupo, para permitir profesores distintos por sede u horario.
- Crear ciclo lo guarda como borrador con una sede responsable. Coordinación puede gestionar los datos comunes si esa sede está en su ámbito y el ciclo opera únicamente allí. En un ciclo de varias sedes, Administrador mantiene los datos comunes y cada Coordinador opera sus grupos. Para publicar se exige una ficha pública completa, plan, precio, fechas válidas y al menos un grupo vendible con sede, aula, aforo, horario y docentes asignados. La admisión se rige por su ventana publicada y Coordinación puede cerrar nuevos ingresos en sus grupos. Un cierre anticipado detiene nuevas reservas, y los plazos ya emitidos siguen la política de pago y conciliación. Los ciclos con historial se archivan.
- Un grupo tiene código único dentro del ciclo, sede, turno, aforo comercial, estado y horario semanal. Mientras esté operativo, el aforo comercial exige un aula apta para cada bloque y queda limitado por la menor capacidad de las aulas asignadas. Mantenimiento o inactivación de un aula exige resolver primero las asignaciones futuras.
- Dos bloques se cruzan si coinciden sus fechas efectivas y día de semana y sus intervalos de hora se solapan. Las horas adyacentes se permiten. La publicación exige que el aula, docente y grupo estén libres en todos sus bloques. Si se usa una excepción de calendario, se validan los mismos cruces para la fecha.
- Reducir cupo exige que la nueva capacidad cubra matrículas confirmadas y reservas vigentes. Una edición de horario con personas matriculadas muestra el impacto, se valida en una sola operación y notifica los cambios. Cada cargo emitido y cada versión histórica de constancia conserva sus datos originales.
- Administrador mantiene las sedes y los datos maestros. Sede registra nombre comercial, dirección, ciudad, contactos públicos, horarios, enlace a mapa y estado. Coordinador académico gestiona las aulas de sus sedes. Aula registra código único por sede, aforo, piso, equipamiento y disponibilidad. Las bajas con historial se tramitan por archivo o inactivación.

## Matrículas y caja

- La búsqueda admite código, estudiante o DNI. Los filtros permiten acotar sede, ciclo, grupo, fecha y estado. El detalle une perfil, matrícula, cargos, pagos autorizados, historial y documentos.
- «Registrar matrícula» abre un asistente real para buscar o registrar al estudiante, elegir oferta y grupo y revisar el resumen. Usa las mismas restricciones de cupo, calendario, duplicidad y documentación del flujo web. Registra el canal interno y el responsable.
- Cambios de grupo y anulaciones aplican las [condiciones de matrícula](03-matricula.md). Personal administrativo solicita el traslado, Coordinador académico de destino aprueba y Personal administrativo de origen ejecuta con motivo. El servidor revalida y cambia plazas en una transacción. Administrador autoriza los traslados entre sedes o posteriores al inicio de clases antes del paso de Coordinación. También decide las anulaciones de matrículas confirmadas.
- El área de pagos reúne la bandeja de verificación, el ingreso de caja y las incidencias. Las operaciones finalizadas se ajustan mediante reversión o devolución, con trazabilidad del movimiento original.

## Informes y reportes

- Una consulta del [formulario público](01-sitio-publico.md) se registra como **Nueva**. Si el usuario deja la sede en blanco, se asigna a la sede principal. El personal puede ingresar contactos recibidos por teléfono, WhatsApp o en sede con su canal. Tomar una consulta la pasa a **En atención** y asigna responsable. Registrar el resultado la pasa a **Atendida**. Reabrir requiere motivo y vuelve a **En atención**.
- El detalle muestra origen, contacto, sede y ciclo de interés, mensaje, responsable, tiempos y notas internas. Abrir WhatsApp lleva a la conversación externa. El estado cambia al registrar un resultado dentro del portal.
- Los reportes de la primera versión son matriculados por grupo, ocupación y vacantes, ingresos por sede y método, y consultas por canal y estado. Coordinación ve los reportes académicos de su ámbito. Personal administrativo ve los reportes operativos de su ámbito. Administrador puede ver consolidados de todas las sedes. Todos respetan filtros y alcance. PDF sirve para imprimir y Excel para trabajar con datos.
- Se aplica por defecto el periodo vigente, con filtro especial para fechas de movimiento. Los PDF incluyen título, filtros, momento de emisión y totales. Los Excel contienen columnas con valores tipados, sin fórmulas provenientes de texto de usuarios. Los importes conciliados y los comprobantes pendientes se presentan por separado.

## Flujos de operación

| Recorrido | Resultado verificable |
| --- | --- |
| Publicar oferta | Un ciclo con precios, programa, grupos y horarios publicados aparece en la oferta dentro de la ventana. El sistema señala el dato que impide publicar en caso de un registro incompleto. |
| Programar un grupo | El sistema detecta cruces de docente, aula o grupo antes de confirmar y muestra los bloques en conflicto. |
| Registrar una matrícula en sede | El personal reutiliza perfiles existentes, elige una opción válida y obtiene código, vencimiento y el enlace de pago o caja. |
| Revisar un comprobante | La bandeja muestra referencia, importe, respaldo e historial. Resolver registra actor, fecha y resultado y actualiza el panel del estudiante. |
| Ajustar el aula de un grupo | La operación comprueba aforo y cruces. Si se guarda, actualiza la agenda y notifica a los estudiantes y docentes afectados. |
| Exportar un reporte | El archivo refleja los filtros efectivos y el usuario recibe únicamente los datos a los que tiene acceso. |
