# Datos y reglas transversales

Las reglas de esta especificación son el comportamiento del portal. Las [capturas](../capturas/README.md) y las tablas de interacciones por ficha conservan la evidencia de Figma. Cuando una captura difiere de una regla funcional, la implementación sigue esta especificación.

## Datos oficiales y responsables

| Dato | Fuente operativa | Quién lo mantiene |
| --- | --- | --- |
| Identidad, correo, contacto y apoderado | Perfil estudiantil único por DNI, vinculado a la cuenta. | Estudiante y Personal administrativo según permisos. |
| Periodo, áreas, sedes y catálogos institucionales | Gestión de datos maestros. | Administrador. |
| Oferta, cursos, horarios, docentes y capacidad | Ciclos publicados, grupos, asignaciones y aulas. Disponibilidad calculada por el backend. | Coordinador académico en sus sedes. Administrador con alcance global. |
| Matrícula y constancia | Registro transaccional y documentos emitidos por el portal. | Estudiante, Personal administrativo y Administrador, según acción. |
| Pago, revisión y conciliación | Obligación de matrícula, intentos, confirmaciones y evidencias. | Personal administrativo de la sede, Administrador y confirmación del proveedor. |
| Asistencia y comunicados | Sesión de clase y registros por grupo, y anuncios con vigencia. | Docente asignado y Coordinador académico. |
| Sedes, mensajes públicos, términos y privacidad | Configuración editorial publicada desde gestión. | Administrador, con consultas asignadas a Personal administrativo. |

## Unidades, fechas y trazabilidad

- La academia usa horario **America/Lima** y la interfaz muestra fechas de Perú. El servidor almacena instantes en UTC. Una fecha civil como nacimiento o fecha de inicio de clases se conserva como fecha. Horarios de clase, corte de matrícula, vigencia de comunicados y revisión operativa se interpretan en la zona de la academia.
- El plazo de revisión de transferencias tiene objetivo de **un día hábil**. Para el indicador, cuentan lunes a viernes con exclusión de los días inhábiles configurados por el Administrador. Las 48 horas de reserva y las 24 horas de corrección son horas corridas. La revisión en plazo puede seguir fuera de la ventana de inscripción inicial según las reglas de pago.
- Los montos se guardan con precisión decimal, moneda PEN y dos decimales. Los proveedores reciben su representación exacta en unidades menores cuando su API lo requiere. Se guarda el importe acordado al reservar y los cambios futuros de precio se aplican a nuevas reservas.
- Los estados operativos se obtienen del servidor. Se registra un evento con actor, fecha, motivo y cambios cuando se corrigen datos de identidad, se cambia un rol, se publica un ciclo, se cambia un grupo, se registra o revisa un pago, se anula una matrícula o se rectifica asistencia.
- Un fallo en un correo, PDF o proveedor se presenta con un estado visible y acciones de recuperación autorizadas. El pago y la reserva se consultan por sus propios estados. La operación principal se conserva cuando la notificación falla.

## Decisiones que resuelven diferencias del diseño

| Tema | Regla del portal |
| --- | --- |
| Pasos de admisión | La cuenta habilita el acceso. Dentro de Matrícula se muestran «Ciclo y área», «Grupo y horario» y «Revisión y reserva». El comprobante, pago y constancia son resultados de ese proceso. |
| Precio por mes o por ciclo | Cada ciclo define la unidad de su precio académico. El portal cobra el derecho de matrícula. El precio de enseñanza es informativo durante esta versión. |
| Cupos | La oferta, el asistente y Gestión consultan la misma disponibilidad calculada. La capacidad física del aula limita al grupo. Se cuentan matrículas confirmadas y reservas vigentes, incluidas las protegidas durante revisión. |
| Constancia y documentos | La reserva permite emitir una orden identificada como tal. El pago aprobado confirma la matrícula y habilita la constancia y el comprobante interno de pago. Cada documento tiene su propia función e identificación. |
| Acceso interno | La intranet es compartida. El rol asignado en la cuenta dirige la sesión a Gestión, Docencia o Estudiante. La autorización se resuelve por rol y alcance en la API. |
| Becas y clases compartidas | Fuera de la primera versión. Las fichas quedan disponibles como referencia de producto. |
| Informes | Los indicadores usan fuentes y filtros consistentes. La interfaz muestra periodo, sede y fecha del cálculo. Los roles solo pueden exportar datos de su ámbito. |

## Parámetros para la puesta en marcha

Antes de publicar, el Administrador carga sedes y aulas reales con sus ubicaciones y horarios, canales institucionales, calendario laboral, periodos, ciclos con fechas y precios, configuración de caja, cuentas receptoras de transferencias y textos institucionales de términos y privacidad. Los métodos digitales se activan después de configurar y probar sus credenciales de producción. Los ejemplos de Figma sirven como material de diseño.

[Modelo y arquitectura](../tecnica/01-arquitectura.md) · [Roles y permisos](08-roles-y-permisos.md) · [Mapa de la web](../mapa-web.md)
