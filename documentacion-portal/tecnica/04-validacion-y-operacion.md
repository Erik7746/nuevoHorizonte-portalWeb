# Validación, seguridad y operación

## Autenticación y autorización

- El backend emite un JWT firmado con referencia a una sesión revocable en una cookie `HttpOnly`, `Secure`, `SameSite=Lax`, con ruta raíz y sin dominio compartido en producción. El cliente consulta el estado al entrar y redirige a Intranet cuando recibe `401`. Las sesiones se almacenan de forma revocable en MariaDB y se rotan al autenticarse, cambiar contraseña o cambiar privilegios.
- La sesión normal vence después de 12 horas de inactividad o 24 horas desde que comenzó. «Recordarme» fija 48 horas de inactividad y un máximo absoluto de siete días. Tokens de verificación de correo e invitación se vencen a las 24 horas, los de recuperación a los 30 minutos y el enlace de autorización del apoderado a las 72 horas.
- Guardar contraseñas con bcryptjs (factor 12 y límite de 72 bytes) y tokens de acción con hash. Comparar el token con el registro vigente, verificar propósito y consumirlo en una única operación. Aplicar límites por cuenta e IP a inicio de sesión, registro, reenvío y recuperación. Las respuestas de recuperación evitan revelar si una cuenta existe.
- Validar origen, tipo de contenido y token CSRF en mutaciones iniciadas desde el navegador, incluida la autenticación. Servir frontend y API bajo el mismo origen. El receptor de avisos de Culqi usa su verificación independiente de la sesión web.
- Cada lectura y mutación verifica el rol y la pertenencia al objeto. El Administrador tiene ámbito global. El Personal administrativo y el Coordinador académico se limitan a sedes asignadas. Docente accede a sus sesiones y grupos, y Estudiante a sus datos y matrícula. Esta regla incluye totales, búsquedas, descargas y exportaciones.
- Para evitar privilegios elevables desde el cliente, las operaciones derivan el actor de la sesión. Los datos de rol, importe, permiso, verificación de correo, aprobación y confirmación se asignan en el servidor. La desactivación, cambio de rol o cambio de sedes invalida sesiones.
- El acceso inicial del primer Administrador se configura desde un proceso interno de inicialización con credenciales de un solo uso. Las altas posteriores usan invitación. Bloquear deshabilitar al último Administrador activo.

## Protección de datos y archivos

- Las respuestas llevan proyecciones explícitas por pantalla. El catálogo público expone oferta y cupos agregados, el QR entrega solo los datos de verificación publicados y el docente recibe nombre y código de alumno para asistencia. Aplicar el mismo filtro a las exportaciones.
- Aceptar vouchers en JPG, PNG o PDF. Verificar tamaño máximo de 5 MB, firma de contenido y extensión de forma coherente. Guardar con clave aleatoria en una ubicación privada y asociar el archivo con el intento. Servir mediante descarga autenticada desde la API, con nombre saneado. El usuario recibe errores de formato sin que el archivo se publique.
- Las cuentas bancarias institucionales, horarios de atención, contactos, textos y parámetros de pago se cargan desde configuración. Las claves secretas de Culqi, base de datos, correo y almacenamiento solo existen en el backend. El Checkout recibe el contexto y las credenciales públicas que Culqi requiere.
- Los códigos introducidos en Yape permanecen dentro del Checkout oficial. El formulario de la academia recibe únicamente el token de pago generado por el proveedor. Las tarjetas y códigos de confirmación de la billetera quedan fuera de los registros del portal. [Culqi Yape](https://docs.culqi.com/es/documentacion/pagos-online/cargo-unico/tokens-yape/)
- Los logs operativos usan ID de solicitud, recurso, resultado, duración y actor interno. Excluir contraseñas, tokens, cookies, archivos, números de documento, contenido del voucher y campos completos de formularios. Restringir el registro de auditoría y proteger el historial contra modificación por cuentas operativas.

## Operación y despliegue

- Revisar las migraciones antes de aplicar y probarlas en una base MariaDB de validación. Usar `prisma migrate dev` en desarrollo, versionar las migraciones y ejecutar `prisma migrate deploy` con una cuenta técnica en preproducción y producción. Ejecutar `prisma generate` durante la compilación del backend. [Flujo de migraciones Prisma 7](https://www.prisma.io/docs/orm/v7/prisma-migrate/workflows/development-and-production)
- Configurar comprobaciones de vida del proceso y preparación para tráfico. La segunda debe validar conexión a MariaDB y exponer un estado mínimo. Las comprobaciones de infraestructura no publican versiones, credenciales o datos de depuración en el portal.
- Ejecutar trabajos recurrentes para vencimientos, reintentos de correos, conciliación, retiro de archivos temporales y revocación de sesiones caducadas. Una tarea que se reintenta usa la misma clave, se pone en espera con un intervalo creciente y se hace visible para revisión si agota sus intentos.
- Alertar cuando falle la entrega de correo, queden vouchers pendientes sobre el plazo objetivo, fallen repetidamente las consultas a Culqi, crezcan los casos de conciliación, existan discrepancias entre cupo y matrículas o el worker deje de avanzar. Las fechas hábiles son de lunes a viernes, excluyendo las fechas inhábiles configuradas.
- Respaldar diariamente MariaDB y el almacenamiento privado. Verificar periódicamente la restauración conjunta de datos y documentos en un ambiente aislado. El objetivo operativo inicial limita a 24 horas la pérdida de datos y a cuatro horas el restablecimiento del servicio.
- Activar cada método electrónico tras validar sus eventos en ambiente de pruebas, cargar credenciales productivas y comprobar la conciliación real desde el servidor. Transferencia y caja siguen la operación manual definida por la academia.

## Criterios de aceptación

| Flujo | Resultado verificable |
| --- | --- |
| Sitio público | Un visitante puede ver oferta y horarios por ciclo y sede, filtrar ciclos, usar contacto y abrir registro o Intranet. Becas y clases compartidas quedan fuera de la primera entrega. |
| Identidad | Un adulto confirma correo y accede. Un menor puede verificar y entrar, pero solo reserva después de la autorización de su apoderado. Una cuenta interna requiere invitación y accede por correo. Un perfil de estudiante preregistrado en sede cumple las mismas verificaciones que un registro público. Un enlace vencido o reutilizado no modifica la cuenta. |
| Separación de acceso | Probar un usuario de cada rol con datos de dos sedes y dos estudiantes. Una petición directa, URL de archivo o exportación fuera de ámbito no revela datos ni totales. |
| Última vacante | Lanzar dos reservas concurrentes para un solo cupo. Una obtiene reserva y la otra recibe `CUPO_AGOTADO`. El reintento de la ganadora conserva la matrícula y obligación originales. Un importe actualizado se confirma antes de ocupar la plaza. |
| Matrícula y documentos | Un borrador conserva selección sin ocupar cupo. Una reserva autoriza su orden, un pago conciliado habilita la constancia y el QR entrega la vigencia correspondiente. |
| Vencimiento y revisión | La reserva vence a las 48 horas o al cierre, lo que ocurra primero. Un voucher oportuno conserva cupo mientras está en revisión. La primera observación concede el plazo adicional documentado y los reenvíos posteriores respetan el nuevo límite. |
| Pago y conciliación | Probar notificaciones duplicadas, importe distinto, pago en plazo, pago con reserva liberada, demora del proveedor y salida antes de finalizar el Checkout. Los cambios de estado provienen de la verificación del backend y se aplican una sola vez. |
| Caja | Apertura por sede, registro de pago, cierre y arqueo quedan atribuidos al operador. Un descuadre permanece visible y se resuelve con el flujo de conciliación y auditoría. |
| Cambio de grupo | Personal de origen registra el pedido, Coordinación de destino decide y Personal ejecuta. Un cambio entre sedes o después del inicio exige la autorización adicional previa. La ejecución revalida cupos y conserva el historial de ambos grupos. |
| Horarios y asistencia | Rechazar cruces por aula, docente o grupo. Docente registra solo la asistencia de su sesión. Coordinación rectifica con motivo y preserva cada versión. Se verifica la agenda de cada rol después de un cambio de horario. |
| Atención y reportes | La consulta pública llega a la bandeja de su sede o a la principal. Los informes de cupos, matrícula, atención y cobro muestran datos e identificadores permitidos para cada rol. |
| Interfaz | Probar navegación con teclado y móvil, mensajes comprensibles para errores, foco al cambiar de paso, etiquetas de formularios y la legibilidad de horarios, tablas y documentos. |

Las pruebas de reservas, pagos, migraciones y permisos se ejecutan contra una base MariaDB de integración. Simular errores y reintentos del proveedor cubre los casos no reproducibles en cada ejecución. Los recorridos con alumnos y personal se prueban en navegador con cuentas de las cinco clases de rol.
