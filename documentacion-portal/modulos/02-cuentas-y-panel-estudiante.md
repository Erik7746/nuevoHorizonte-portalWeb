# Cuentas, intranet y experiencia del estudiante

El usuario entra por una sola [intranet](../pantallas/05-iniciar-sesion.md). Después de autenticar, el portal abre el panel asignado a su rol. La persona puede cerrar sesión desde cualquier área privada. El acceso y los datos de cada vista se validan en el servidor. [Roles y permisos](08-roles-y-permisos.md)

## Registro y activación

| Dato | Regla |
| --- | --- |
| Identidad | DNI peruano de ocho dígitos, nombres, apellidos y fecha de nacimiento. DNI único por persona. Fecha válida y anterior a la fecha actual. |
| Contacto | Correo único, sin distinción entre mayúsculas y minúsculas, y celular. El correo se verifica con un enlace de un solo uso. |
| Colegio | Colegio de procedencia obligatorio para reservar. Año de egreso opcional. |
| Cuenta | Registro público asigna únicamente el rol Estudiante. La cuenta nueva pide verificar el correo antes de acceder. Las cuentas del equipo se crean por invitación. |
| Contraseña y consentimiento | Contraseña de al menos 12 caracteres y confirmación. Se registra la versión aceptada de términos y el aviso de privacidad. |
| Menor de 18 años | Antes de emitir reserva se requieren nombre, vínculo, celular y correo del apoderado adulto. El apoderado autoriza desde un enlace de un solo uso. El estudiante puede verificar correo, acceder a su perfil, corregir datos y reenviar la autorización. |

- Si una persona empieza en admisión presencial, el personal registra la ficha y envía una invitación para vincular la cuenta. El registro web busca por DNI, vincula la ficha existente tras validar el correo correspondiente y evita perfiles duplicados. La persona que ya tiene acceso se dirige a ingreso o recuperación.
- El enlace de verificación y activación vence en 24 horas. El de recuperación vence en 30 minutos. Crear un enlace nuevo invalida el anterior para la misma acción. La autorización del apoderado vence a las 72 horas y se puede renovar. Si cambia el correo del apoderado, se requiere una nueva autorización para reservas futuras.
- Las respuestas públicas de acceso, recuperación y reenvío son genéricas donde revelar la existencia de una cuenta sería innecesario. El correo y la contraseña distinguen errores de formato en el navegador y la API valida de nuevo al enviar.

## Acceso y perfil

- El acceso usa correo o DNI y contraseña para estudiantes. Las cuentas del equipo ingresan con su correo. Un enlace a una vista privada solicita autenticación y se retoma si corresponde al rol. Un usuario activo que intenta entrar a un área diferente ve una página de acceso restringido con retorno a su panel.
- Todo cambio de contraseña por recuperación invalida las sesiones anteriores. «Recordarme» vence tras 48 horas de inactividad o siete días desde el inicio. La sesión normal vence tras 12 horas de inactividad o 24 horas desde el inicio. El rol y la asignación de sedes se comprueban en cada operación protegida.
- El estudiante puede actualizar celular, colegio, año de egreso y datos del apoderado. Los nombres, el DNI y la fecha de nacimiento se rectifican con Personal administrativo mediante registro de motivo y validación de identidad. El cambio de correo requiere contraseña actual y verificación del nuevo correo. El correo anterior sigue en uso hasta completar el cambio.
- El estudiante puede cambiar su contraseña desde Perfil y cerrar sus demás sesiones. Al guardar desde el paso de confirmación de matrícula vuelve a su resumen con la información actualizada.

## Panel y navegación

| Vista o estado | Información y acción |
| --- | --- |
| [Panel inicial](../pantallas/06-panel-estudiante.md) | Bienvenida, avance del perfil, ciclos abiertos y avisos. Permite iniciar o retomar un borrador. |
| Reserva activa | Código, ciclo, grupo, vencimiento y estado del pago. Ofrece continuar el pago, reemplazar un voucher observado o cancelar la reserva mientras el flujo lo permita. |
| [Panel matriculado](../pantallas/22-panel-estudiante-matriculado.md) | Matrícula confirmada, constancia, comprobante de pago, clases del día, horario semanal, docentes y comunicados. Permite descargar el horario como PDF. |
| Reserva vencida o anulada | Motivo y fecha, historial disponible y acceso para volver a elegir un grupo si el periodo acepta inscripciones. |
| Perfil | Datos personales, contacto, apoderado cuando corresponde, sesiones y estado de verificación. [Referencia de diseño](../pantallas/11-mi-perfil.md) |

- La navegación estudiantil incluye Panel, Matrícula, Horario, Perfil y salida al sitio público. El acceso a horarios personales y asistencia requiere una matrícula confirmada. El estudiante puede ver horarios públicos antes de reservar.
- Si aparecen matrículas confirmadas de periodos distintos, el panel elige el periodo vigente más próximo y ofrece un selector. Los documentos históricos se consultan en Matrícula. El sistema bloquea cruces de horario según las reglas de matrícula.

## Criterios de aceptación

- Registro con DNI ya asociado a un perfil no crea otra persona. La recuperación permite que el titular vuelva a acceder.
- Un menor que verificó su correo puede completar su perfil. Mientras falte autorización de su apoderado, la interfaz explica el paso y el servidor impide emitir la reserva web.
- La misma vista de acceso redirige a Estudiante, Docente o Gestión según el rol. Un cambio de rol o sede se refleja aunque exista una sesión abierta.
- La misma matrícula pasa de reserva con pago pendiente a panel matriculado y documentos cuando se confirma el pago.
