# Contrato REST

Todas las rutas de las tablas son relativas a `/api/v1`. El URI expresa el recurso. Los cambios de estado usan acciones específicas y validan la transición y a su responsable. El contrato se publica en OpenAPI 3.1 y sirve de referencia para el cliente JavaScript del frontend.

## Convenciones

- Usar JSON UTF-8 salvo carga de archivos y descarga de documentos. En series paginadas, `data` contiene la lista y `meta` devuelve `page`, `pageSize` y `total`. El tamaño predeterminado es 25 y el máximo es 100. Los filtros y el orden se validan contra listas permitidas y una clave estable resuelve empates.
- En éxito, devolver `200` para lecturas y actualizaciones, `201` para una creación con `Location`, `204` para cerrar sesión y `202` para una tarea que sigue procesándose. En error, devolver un objeto `error` con `code`, `message` y `fields`, más un `requestId` en el nivel superior.
- Estados de error comunes: `400` solicitud mal formada, `401` sesión ausente o vencida, `403` acción vedada al rol, `404` recurso ausente o fuera del ámbito, `409` duplicado o conflicto de estado, `422` campos incorrectos, `429` límite de frecuencia y `503` dependencia temporalmente indisponible.
- En la reserva, intentos de pago, presentación de vouchers y movimientos manuales aceptar `Idempotency-Key`. Persistir el resultado vinculado al actor, acción y huella de la carga. La misma clave y carga recuperan la respuesta original. Una carga distinta devuelve `409 IDEMPOTENCY_CONFLICT`. Cuando el proveedor expone su propia clave de idempotencia, mantener la correspondencia.
- Los DTO usan montos decimales como cadenas y PEN como moneda, fecha calendario en `YYYY-MM-DD` e instantes en ISO 8601 UTC. Las respuestas privadas y archivos usan `Cache-Control: no-store`. Los listados públicos pueden usar caché breve y se invalidan al publicar cambios. La reserva siempre comprueba disponibilidad en MariaDB.
- Los destinos `/gestion`, `/docente` y `/estudiante` son rutas de interfaz. Las respuestas de sesión devuelven el rol y el contexto autorizado. React determina la sección inicial con estos datos.

## Área pública e identidad

| Método y recurso | Entrada y resultado |
| --- | --- |
| `GET /publico/inicio` | Resumen para inicio con ciclos publicados, oferta próxima y sedes activas. |
| `GET /publico/ciclos` | Filtros como `q`, `area`, `turno`, `sede`, `duracion`, `universidad` y `soloConVacantes`. Devuelve precio, fechas y cupos agregados, con señal de cupo bajo cuando la ocupación alcanza 90 % o más y quedan vacantes. |
| `GET /publico/ciclos/:slug` | Detalle público con plan, requisitos y grupos publicados, disponibilidad y horarios resumidos. |
| `GET /publico/ciclos/:slug/plan.pdf` | Descargar plan de estudios publicado del ciclo. |
| `GET /publico/sedes`, `GET /publico/sedes/:slug` | Ubicación, horarios de atención e información publicada de sede. |
| `GET /publico/contacto`, `POST /publico/consultas` | Consultar canales. Registrar una consulta con nombres, celular, correo, mensaje y consentimiento. El ciclo y la sede son opcionales. La consulta sin sede se asigna a la principal. |
| `GET /publico/legal/:tipo` | Consultar el texto y la versión vigente de términos o aviso de privacidad. |
| `GET /publico/constancias/:token` | Validar autenticidad con institución, código, ciclo, fecha de emisión y vigencia. El archivo y los datos completos requieren sesión y permiso. |
| `GET /auth/csrf` | Entregar token de antifalsificación para las mutaciones del navegador. |
| `POST /auth/registro` | Registro de estudiante con identificación, contacto, contraseña, consentimiento y apoderado si aplica. Inicia verificación de correo y autorización del apoderado cuando corresponda. |
| `POST /auth/confirmar-correo`, `POST /auth/reenviar-verificacion` | Consumir token de un solo uso o solicitar nuevo enlace con respuesta genérica. |
| `POST /auth/autorizar-apoderado`, `POST /auth/activar-cuenta` | Aceptar autorización del apoderado o activar con token y contraseña la cuenta interna invitada o el registro de estudiante asistido por personal. |
| `POST /auth/sesion`, `GET /auth/sesion`, `DELETE /auth/sesion` | Ingresar con identificador y contraseña, recuperar el contexto de la sesión y cerrar la sesión actual. El DNI se admite para Estudiante. Los cuatro roles internos usan correo. |
| `DELETE /auth/sesiones/otras` | Cerrar las demás sesiones de la cuenta y conservar la actual. |
| `POST /auth/recuperar-contrasena`, `POST /auth/restablecer-contrasena` | Enviar enlace de recuperación mediante respuesta genérica y consumirlo para cambiar la contraseña. |
| `POST /auth/cambiar-contrasena` | Cambiar contraseña mediante sesión y contraseña vigente. Rotar sesión y revocar las demás. |

## Estudiante

Los IDs de recursos se resuelven dentro de la cuenta autenticada. Los procesos asistidos ejecutan las mismas reglas con el actor y alcance propios.

| Método y recurso | Entrada y resultado |
| --- | --- |
| `GET /estudiante/panel` | Perfil mínimo, matrícula vigente si existe, estado de pago, siguientes acciones y comunicados vigentes. |
| `GET /estudiante/perfil`, `PATCH /estudiante/perfil` | Leer y actualizar los campos personales editables. |
| `POST /estudiante/perfil/cambio-correo`, `POST /estudiante/perfil/confirmar-correo` | Pedir cambio con contraseña vigente y confirmar la dirección nueva con token. |
| `POST /estudiante/perfil/reenviar-autorizacion-apoderado` | Solicitar un nuevo enlace con respuesta que no revela datos del apoderado. |
| `GET /estudiante/matriculas`, `GET /estudiante/matriculas/:id` | Matrícula vigente e historial con estados, tarifas fijadas y grupo. |
| `GET /estudiante/matricula/borrador?periodoId=...`, `PUT /estudiante/matricula/borrador`, `DELETE /estudiante/matricula/borrador?periodoId=...` | Recuperar, guardar o descartar la selección por periodo de ciclo, área y grupo. Carrera y universidad son opcionales. Devuelve qué paso puede continuar. |
| `POST /estudiante/matriculas`, `POST /estudiante/matriculas/:id/anulaciones` | Crear reserva con borrador elegible, colegio, correo verificado, autorización del apoderado si corresponde y versión de declaración. Anular la propia reserva impaga si no hay revisión activa ni intento electrónico aún cobrable. |
| `POST /estudiante/matriculas/:id/traslados`, `GET /estudiante/matriculas/:id/traslados` | Presentar una solicitud de cambio de grupo al personal de origen y consultar su estado. |
| `GET /estudiante/matriculas/:id/orden.pdf`, `GET /estudiante/matriculas/:id/constancia.pdf` | Obtener orden o constancia autorizada según estado. |
| `GET /estudiante/horario`, `GET /estudiante/horario.pdf`, `GET /estudiante/comunicados` | Cargar agenda, descarga y avisos del grupo autorizado. Admitir fecha o semana cuando corresponde. |
| `GET /estudiante/asistencia` | Consultar únicamente la asistencia propia por matrícula y rango de fechas. |
| `GET /estudiante/matriculas/:id/pago` | Consultar obligación, métodos habilitados, estado de revisión y vencimiento. |
| `POST /estudiante/matriculas/:id/pago/intentos` | Crear intento para `YAPE`, `TRANSFERENCIA`, `PAGO_EFECTIVO` o `CAJA` si está habilitado. La API fija monto, moneda y vencimiento. Devuelve instrucciones, contexto de checkout, CIP u orden según el método. La revisión activa y órdenes cobrables bloquean abrir otro método hasta que se resuelvan. |
| `GET /estudiante/matriculas/:id/pago/intentos/:intentoId`, `POST /estudiante/matriculas/:id/pago/intentos/:intentoId/cargo-yape` | Consultar el resultado del intento. El segundo recurso recibe el token del Checkout oficial y crea o verifica el cargo desde el backend. |
| `POST /estudiante/matriculas/:id/pago/intentos/:intentoId/cancelaciones` | Solicitar cancelación de orden electrónica. Confirmar el estado con el proveedor antes de habilitar otro método. Para retirar un voucher en revisión se requiere gestión del personal. |
| `POST /estudiante/matriculas/:id/pago/intentos/:intentoId/vouchers` | `multipart/form-data` con operación, banco, fecha, monto y archivo. Guarda una versión para la bandeja de revisión. |
| `GET /estudiante/matriculas/:id/pago/vouchers/:voucherId/archivo` | Consultar la evidencia subida dentro de los recursos propios. |
| `GET /estudiante/matriculas/:id/pago/comprobante.pdf` | Descargar comprobante interno de un pago aplicado. |

### Eventos de Culqi

`POST /integraciones/culqi/eventos` recibe avisos del proveedor. El receptor valida la procedencia conforme al contrato de Culqi y consulta el cargo u orden desde el backend con credenciales privadas. Solo una confirmación verificable y coincidente con la referencia, monto y moneda puede aplicar el pago. El evento se deduplica. Un pago acreditado con reserva ya liberada se envía a conciliación. La carga del evento y el retorno del checkout se usan para iniciar la consulta de estado. [Culqi Yape](https://docs.culqi.com/es/documentacion/pagos-online/cargo-unico/tokens-yape/) · [Culqi PagoEfectivo](https://docs.culqi.com/es/documentacion/pagos-online/ordenes-de-pago/pago-efectivo/)

## Docente

| Método y recurso | Entrada y resultado |
| --- | --- |
| `GET /docente/agenda` | Agenda por rango de fechas con sesiones asignadas. |
| `GET /docente/grupos`, `GET /docente/grupos/:id/estudiantes` | Listar grupos asignados y estudiantes matriculados en el ámbito de su asignación con nombre y código de alumno. |
| `GET /docente/sesiones/:id` | Detalle de una sesión asignada y lista mínima de estudiantes autorizados. |
| `GET /docente/sesiones/:id/asistencia`, `PUT /docente/sesiones/:id/asistencia` | Leer o guardar un lote de marcas con versión para detectar edición concurrente. Validar que la sesión esté habilitada, que se registre desde la hora de inicio y que cada estudiante perteneciera al grupo al comenzar. Docente puede rectificar hasta 24 horas después del fin programado. La marca `JUSTIFICADA` requiere observación, y el lote completo desde inicio habilita el estado realizado. |
| `GET /docente/comunicados` | Consultar avisos publicados para las asignaciones vigentes. |

## Gestión interna

Los listados devuelven datos solo de las sedes que el actor puede consultar. `sedeId` filtra un alcance ya autorizado. Las acciones específicas requieren también el permiso de la matriz funcional.

| Método y recurso | Entrada y resultado |
| --- | --- |
| `GET /gestion/dashboard` | Indicadores por sede, periodo y rango de fecha con alcance por rol. |
| `GET /gestion/usuarios`, `POST /gestion/invitaciones`, `POST /gestion/invitaciones/:id/reenviar`, `POST /gestion/invitaciones/:id/revocar` | El administrador consulta cuentas internas y emite, reenvía o revoca una invitación. |
| `PATCH /gestion/usuarios/:id/acceso` | Modificar rol, sedes habilitadas o estado de cuenta interna. Auditar y revocar sesiones al cambiar permisos. |
| `GET /gestion/estudiantes`, `GET /gestion/estudiantes/:id`, `POST /gestion/estudiantes`, `PATCH /gestion/estudiantes/:id` | Buscar, consultar, preregistrar asistidamente o corregir datos con autorización y sede válida. La cuenta y sus verificaciones se completan antes de reservar. DNI y fecha de nacimiento se rectifican con motivo auditado. |
| `GET /gestion/:catalogo`, `GET /gestion/:catalogo/:id`, `POST /gestion/:catalogo`, `PATCH /gestion/:catalogo/:id` | Rutas para periodos, ciclos, áreas, cursos, sedes, aulas, turnos y grupos. Cada recurso tiene su esquema, ámbito y permiso. `:catalogo` representa dichos nombres en el contrato. |
| `POST /gestion/ciclos/:id/publicacion`, `PUT /gestion/ciclos/:id/areas`, `PUT /gestion/ciclos/:id/cursos` | Cambiar publicación o configurar relaciones académicas. La apertura revisa fechas, precios y grupos utilizables. Al reservar, un precio actualizado se confirma antes de retener el cupo. Coordinación edita datos comunes si administra la sede responsable y todos los grupos están en ella. Con grupos de otras sedes únicamente Administración edita datos comunes. Coordinación publica, programa o cierra los grupos de su sede. |
| `GET /gestion/grupos/:id/horarios`, `PUT /gestion/grupos/:id/horarios`, `PUT /gestion/grupos/:id/docentes`, `POST /gestion/grupos/:id/publicacion` | Consultar, planificar y asignar clases y publicar o cerrar grupos con control de cruces, aforo y ámbito de sede. |
| `GET /gestion/sesiones`, `PATCH /gestion/sesiones/:id`, `POST /gestion/sesiones/:id/rectificaciones-asistencia` | Consultar o gestionar sesiones y rectificar registros con motivo obligatorio. |
| `GET /gestion/comunicados`, `POST /gestion/comunicados`, `PATCH /gestion/comunicados/:id`, `POST /gestion/comunicados/:id/publicacion` | Crear, actualizar, publicar o retirar un aviso dentro de su ámbito. |
| `GET /gestion/matriculas`, `GET /gestion/matriculas/:id`, `POST /gestion/matriculas` | Listado operativo, detalle y alta asistida que pasa por las mismas validaciones de disponibilidad y pago que la matrícula en línea. |
| `POST /gestion/matriculas/:id/traslados`, `GET /gestion/traslados`, `POST /gestion/traslados/:id/validar-solicitud` | Personal de origen registra y valida el pedido propio o recibido desde Estudiante. |
| `POST /gestion/traslados/:id/autorizaciones`, `POST /gestion/traslados/:id/decisiones`, `POST /gestion/traslados/:id/ejecuciones` | Administración autoriza antes de Coordinación para otra sede o después de empezar clases. Coordinación de destino decide. Personal de origen ejecuta, revalida y transfiere cupos en una sola transacción. La aprobación por sí sola mantiene los cupos vigentes. |
| `POST /gestion/matriculas/:id/anulaciones`, `GET /gestion/anulaciones`, `POST /gestion/anulaciones/:id/decisiones` | Anular reserva impaga sin revisión activa ni intento electrónico cobrable o registrar solicitud de anulación de confirmada. Solo el Administrador resuelve la anulación de confirmada y registra motivo. |
| `GET /gestion/matriculas/:id/constancia.pdf` | Descargar constancia emitida con permiso y auditoría. |
| `GET /gestion/pagos`, `GET /gestion/pagos/vouchers/:id/archivo`, `POST /gestion/pagos/vouchers/:id/revisiones` | Consultar obligaciones y vouchers, descargar un adjunto autorizado y registrar una revisión autorizada con aprobación, observación o retiro y su motivo cuando corresponda. |
| `GET /gestion/caja/sesiones`, `POST /gestion/caja/sesiones`, `POST /gestion/caja/sesiones/:id/cierre` | Consultar, abrir y cerrar sesión de caja por sede y operador. El cierre registra declaración, cálculo y diferencias de arqueo. |
| `POST /gestion/pagos/:id/movimientos-caja`, `GET /gestion/pagos/conciliaciones`, `POST /gestion/pagos/conciliaciones`, `POST /gestion/pagos/conciliaciones/:id/resoluciones` | Registrar un cobro de caja con referencia y responsable. Registrar, consultar y resolver pagos tardíos, discrepantes o duplicados. Registrar motivo e identificar devolución o movimiento compensatorio con la referencia correspondiente. |
| `GET /gestion/consultas`, `GET /gestion/consultas/:id`, `POST /gestion/consultas/:id/gestiones`, `POST /gestion/consultas` | Bandeja, detalle y seguimiento. Alta asistida por otros canales. |
| `GET /gestion/reportes/:tipo`, `GET /gestion/reportes/:tipo/archivo?formato=...` | Vista y exportación en PDF o XLSX. Aplican permisos, filtros y campos específicos del tipo de reporte. |
| `GET /gestion/configuracion`, `PATCH /gestion/configuracion` | Ajustar parámetros institucionales, fechas inhábiles y métodos habilitados. Las credenciales productivas se gestionan en el entorno del backend. |
| `GET /gestion/auditoria` | Consultar eventos administrativos con filtro por actor, entidad, fecha y operación. |

## Conflictos que la interfaz debe tratar

| Código | Comportamiento |
| --- | --- |
| `CUPO_AGOTADO` o `HORARIO_EN_CONFLICTO` | Conservar la selección válida, recargar opciones y limitar al rol el detalle de disponibilidad. |
| `MATRICULA_VIGENTE` | Mostrar la matrícula existente dentro del ámbito autorizado. |
| `RESERVA_VENCIDA` | Actualizar el estado, reabrir la selección si el ciclo y el cupo lo permiten y deshabilitar el pago de la orden vencida. |
| `PAGO_YA_APLICADO` | Mostrar el estado vigente y el comprobante asociado si puede consultarlo. |
| `ESTADO_MODIFICADO` | Refrescar la vista y requerir nueva confirmación antes de repetir la acción. |
| `METODO_NO_HABILITADO` | Refrescar métodos y ofrecer los disponibles para la sede. |

Las restricciones y los estados se amplían en el [modelo de datos](02-modelo-de-datos.md). La seguridad, operación y criterios de salida se detallan en [validación y operación](04-validacion-y-operacion.md).
