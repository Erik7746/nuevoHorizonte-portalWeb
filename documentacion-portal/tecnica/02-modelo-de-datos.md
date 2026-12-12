# Modelo de datos e integridad

El esquema relacional usa MariaDB e InnoDB. Todas las relaciones operativas tienen claves foráneas. Los importes se guardan en `DECIMAL(12,2)` en PEN. Las marcas de evento se guardan en UTC y las fechas académicas y horas de calendario en la zona `America/Lima`. DNI, teléfono, código de matrícula y referencia de pago son cadenas. Los identificadores internos se exponen en formato opaco y los códigos visibles tienen sus propios índices únicos.

## Identidad y alcance

| Entidad | Atributos y restricciones |
| --- | --- |
| Usuario | ID, rol único, correo normalizado único, hash de contraseña, estado y verificación de correo. Roles `ADMINISTRADOR`, `PERSONAL_ADMINISTRATIVO`, `COORDINADOR_ACADEMICO`, `DOCENTE`, `ESTUDIANTE`. Deshabilitar la cuenta preserva su historial y revoca sus sesiones. |
| PerfilEstudiante | Vínculo uno a uno opcional con Usuario. El login por DNI se resuelve aquí y solo está habilitado para Estudiante. El personal puede preregistrar al estudiante para invitarlo a activar su cuenta. DNI de ocho dígitos único, nombres, apellidos, nacimiento, celular, colegio y datos escolares. Incluir un código de alumno único para listados académicos. El perfil asistido conserva su sede de origen y exige las mismas verificaciones antes de reservar. |
| Apoderado | Relación con PerfilEstudiante, nombres, vínculo, contacto y autorización. Exigido si el estudiante es menor de edad. |
| Consentimiento | Actor, estudiante, tipo, versión del texto, fecha y evidencia. Cada nueva versión o revocación se registra como nuevo evento. |
| UsuarioSede | Relación única por usuario y sede para Personal administrativo y Coordinador académico. El administrador tiene alcance global por su rol. Docente obtiene su alcance por asignación a grupo y curso. |
| Sesion, TokenAccion e Invitacion | Sesión revocable con vencimiento. Tokens de confirmación, recuperación e invitación de un solo uso, guardados en forma de hash. La invitación vincula el rol y las sedes que autorizó el administrador. |

## Configuración académica e intranet

| Entidad | Atributos y restricciones |
| --- | --- |
| Sede y Aula | Sede con nombre, slug único, dirección, referencias, atención y estado. Aula con código único por sede, aforo, piso, equipamiento y estado operativo. |
| Periodo, Ciclo y Area | Periodo con código y fechas. La configuración institucional conserva la sede principal, versiones de textos públicos, fechas inhábiles y métodos de pago habilitados. Ciclo pertenece a un periodo, identifica su sede responsable y contiene slug único, nombre, descripción, fechas académicas, apertura y cierre de matrícula, inscripción y precio informativo con unidad mensual o por ciclo y plan de cuotas informativo cuando se publique. La autorización para cambiar sus datos comunes comprueba la sede responsable y las sedes de sus grupos. Área es un catálogo compartido. |
| CicloArea y CursoCiclo | Relaciones únicas para habilitación del área y carga de cursos de un ciclo. CursoCiclo vincula Curso, área opcional y horas semanales. Si todas las áreas comparten un curso se registra una sola relación común. |
| Grupo | Ciclo, código único dentro del ciclo, sede, aula principal, turno, capacidad aprobada y estado operativo. La capacidad debe ser positiva y ajustarse al aforo de cada aula utilizada. |
| AsignacionDocente | Docente, grupo, curso y vigencia. El docente accede al grupo mediante estas asignaciones. La asignación deja historial cuando cambia el responsable del curso. |
| BloqueHorario | Grupo, curso, aula, asignación docente, día de semana, horas y vigencia. Cambios se validan por traslape de grupo, docente y aula en fechas coincidentes. Aulas y grupos se validan por sede. |
| SesionAcademica | Sesión de fecha definida derivada del bloque, con horario efectivo y estado. Se materializa una sola vez por bloque y fecha. Estados `PROGRAMADA`, `REALIZADA` y `CANCELADA`. Se marca realizada al guardar la lista completa desde la hora de inicio. Permite cancelación o reprogramación conservando el historial. |
| Asistencia e HistorialAsistencia | Una fila por sesión y matrícula, con estado, autor, observación para una marca justificada y marca de tiempo. Cada modificación autorizada guarda valor anterior, valor nuevo y motivo cuando corresponde. Estados `PRESENTE`, `TARDANZA`, `AUSENTE` y `JUSTIFICADA`. Una fila faltante representa un registro pendiente. La pertenencia al grupo se evalúa a la hora de inicio de la sesión. |
| Comunicado | Autor, sede, título, contenido, fecha de publicación, vencimiento opcional y estado. La audiencia puede ser la sede, un ciclo dentro de esa sede o un grupo de la sede. Las referencias se validan dentro del ámbito del autor. |

## Matrícula y cobro

| Entidad | Atributos y restricciones |
| --- | --- |
| BorradorMatricula | Estado editable de selección del estudiante con periodo, ciclo, área y grupo opcional, carrera y universidad opcionales y último paso. El borrador tiene un índice único por estudiante y periodo y carece de cupo asociado. |
| Matricula | Código visible único, estudiante, periodo, ciclo, área, carrera y universidad opcionales, grupo actual, canal de alta, versión de declaración, tarifa fijada, estado, vencimiento y fecha de confirmación. Estados `RESERVADA`, `CONFIRMADA`, `VENCIDA`, `ANULADA`. |
| VigenciaMatricula | Vincula una matrícula vigente con pareja única estudiante/periodo y relación uno a uno con Matricula. Se crea al reservar y se borra en la misma transacción al vencer o anular. Los registros históricos permanecen en Matricula. |
| SolicitudTraslado y SolicitudAnulacion | Matrícula, origen, destino si aplica, solicitante, ámbito, motivo, estados, hitos y responsables. Traslados entre sedes o tras el inicio requieren autorización del Administrador antes de la decisión académica. La ejecución de Personal de origen queda separada de la aprobación de Coordinación de destino. |
| HistorialMatricula y HistorialGrupo | Transición, actor, motivo y fecha. Cada asignación de grupo tiene intervalo de vigencia para conservar horarios y asistencias históricas. |
| ObligacionPago | Una por matrícula. Concepto de inscripción, importe fijo, moneda, vencimiento, saldo y estado: `PENDIENTE`, `EN_VALIDACION`, `OBSERVADO`, `PAGADO`, `VENCIDO`, `ANULADO`. La inscripción tiene importe inicial de S/ 50.00 configurable y la academia absorbe la comisión del medio. |
| IntentoPago | Método, monto, vencimiento de código u orden, referencia interna, referencia externa, estado y tiempos del proveedor. Una referencia externa de una cuenta recaudadora solo se acepta una vez por método. Se conserva el historial de intentos cuando se cambia de método. |
| Voucher y RevisionVoucher | Voucher con archivo privado, operación, banco de origen y destino, importe y fecha. Cada envío adjunta una versión y fecha de recepción. La revisión guarda decisión, autor, observación y marca temporal. Los movimientos efectivamente conciliados tienen referencia única por cuenta recaudadora y operación bancaria. |
| SesionCaja y ArqueoCaja | Sede, operador, inicio, cierre, importes calculados y declarados, diferencia y resolución. Movimientos de caja se enlazan a una sesión operativa vigente dentro de la sede. |
| MovimientoPago | Evidencia de aprobación real de caja, transferencia o notificación de proveedor, con método, referencia, fecha efectiva, monto y responsable. Una obligación admite una sola aplicación de pago. Los movimientos duplicados, tardíos o discrepantes se mantienen visibles para conciliación sin modificar automáticamente matrícula ni cupo. Un CasoConciliacion vincula el movimiento y la eventual devolución o movimiento compensatorio, con motivo y autor. |
| DocumentoEmitido | Tipo, versión, código, fecha, estado, contenido fijado para emisión, clave de almacenamiento y token de verificación cuando corresponda. Tipos: orden de reserva, constancia final y comprobante interno de pago. Se restringe el derecho de emisión por estado y el QR valida constancias mediante un token aleatorio. |
| ReferenciaIdempotencia y EventoProveedor | Claves únicas por ámbito, actor u operación del proveedor, huella de solicitud y resultado persistido. Identifican reintentos, pagos tardíos y solicitudes repetidas sin aplicar efectos duplicados. |

## Atención, auditoría y tareas

- `Consulta` registra canal, nombre, contacto, sede, ciclo consultado, mensaje, consentimiento y estado `NUEVA`, `EN_ATENCION` o `ATENDIDA`. `GestionConsulta` registra asignación, cambios y atención. La sede informada o asignada define el ámbito de trabajo del personal.
- `EventoAuditoria` registra actor, rol, ámbito, entidad, acción, fecha, motivo, cambios minimizados y correlación. Conserva explícitamente cambios de cuenta, acceso y permisos, pagos, revisión de vouchers, anulaciones, cambios de grupo y rectificaciones de asistencia.
- `Tarea` almacena trabajo diferido, clave única, intentos, disponibilidad, concesión, último error y estado. La notificación se encola en la transacción de la operación que la provoca, y se envía una vez que se confirma esa transacción.
- `ArchivoPrivado` guarda la clave aleatoria de almacenamiento, suma de integridad, tipo detectado, tamaño y propietario funcional. Los registros operativos tienen baja lógica si ya tienen relaciones históricas.

## Transacciones de matrícula y pagos

1. Para reservar, cambiar, confirmar o liberar una matrícula, abrir una transacción corta con aislamiento `ReadCommitted`. Bloquear las filas necesarias con lecturas bloqueantes en un orden común: periodo/ciclos, estudiante y grupos que intervienen ordenados por ID, seguidos por matrícula y obligación. El mismo protocolo aplica a operaciones de caja, revisión de voucher, expiración y eventos de proveedor. Las lecturas de disponibilidad se ejecutan después de adquirir los bloqueos.
2. Al reservar, revisar la vigencia previa del estudiante. Si la reserva ya alcanzó su vencimiento efectivo y carece de voucher oportuno en revisión, vencerla y retirar su vigencia en esa transacción. Validar ciclo y grupo habilitados, periodo, datos, precio, cupo y traslapes con matrículas vigentes de otros periodos. Crear matrícula, obligación y vigencia juntas.
3. Para ocupar el último cupo, calcular la disponibilidad bajo el bloqueo del grupo. Cuentan las matrículas confirmadas y las reservas con plazo vigente o voucher oportuno en revisión. El límite incluye el aforo aplicable a todos los bloques. Marcar como cupo bajo cuando la ocupación alcanza 90 % o más y quedan vacantes. Mostrar un error recuperable cuando otro estudiante ocupa primero el cupo.
4. Usar la fecha y hora del servidor en todas las decisiones. Programar expiraciones asíncronas y considerar vencidos los plazos al leer y validar, incluso si el worker todavía no materializó el cambio. El vencimiento inicial es el menor entre 48 horas desde la reserva y el cierre del ciclo. Un voucher enviado a tiempo mantiene la reserva durante la revisión. La primera observación amplía el plazo hasta el mayor entre su vencimiento vigente y 24 horas desde la observación.
5. La aplicación de un pago válido confirma la matrícula reservada y habilita constancia final en la misma transacción. La orden de reserva y el comprobante interno conservan su identidad propia. Una acreditación recibida después de liberar el cupo crea un caso de conciliación.
6. Hacer reintentos acotados ante conflictos transaccionales reintentables y devolver un conflicto consistente si persisten. Las llamadas a correo, proveedores y almacenamiento quedan fuera de los bloqueos de datos. [Transacciones de Prisma 7](https://www.prisma.io/docs/orm/v7/prisma-client/queries/transactions)

Los cambios de programación adquieren bloqueos de los recursos afectados (grupo, aula y docente) en orden estable antes de consultar traslapes y aforo. Un movimiento de aula o reasignación docente bloquea tanto el recurso anterior como el nuevo. Las pruebas deben cubrir dos sesiones concurrentes que pretenden ocupar el mismo recurso.

Índices mínimos para listados y tareas: matrícula por periodo, sede/grupo y estado; grupo por ciclo, sede y turno; sesiones por grupo y fecha y por docente y fecha; obligaciones por estado y vencimiento; revisiones por estado y recepción; consultas por sede, estado y fecha; y auditoría por recurso y fecha.
