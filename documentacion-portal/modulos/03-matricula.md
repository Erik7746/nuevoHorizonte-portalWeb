# Matrícula en línea

El estudiante con correo verificado y perfil completo puede reservar una plaza para un grupo publicado. La matrícula se confirma al pagar el cargo de inscripción. Estudiante y personal administrativo usan las mismas condiciones de elegibilidad, precio y disponibilidad.

## Recorrido del estudiante

| Etapa | Comportamiento | Referencia visual |
| --- | --- | --- |
| 1. Ciclo y área | Elige uno de los ciclos con matrícula abierta y un área que figure en su plan. Carrera y universidad objetivo son opcionales. La selección previa desde la página pública se conserva después del ingreso si sigue disponible. | [07 · Ciclo y área](../pantallas/07-matricula-ciclo-area.md) |
| 2. Grupo y horario | Elige una sede y un grupo del ciclo compatibles con el área. Se muestran turno, fechas, bloques por curso, aula o sede, docentes y plazas libres. Si el grupo está lleno, conserva el contexto y puede escoger otro. | [08 · Grupo y horario](../pantallas/08-matricula-grupo-horario.md) |
| 3. Revisión y reserva | Revisa identidad, oferta, calendario, sede, condiciones y costo. El botón **Reservar vacante** exige aceptar las condiciones de matrícula y solicita una comprobación final al servidor. Volver a editar el perfil conserva el borrador y regresa a esta pantalla. | [09 · Confirmación](../pantallas/09-matricula-confirmacion.md) |
| 4. Pago y constancia | Muestra el código de reserva, el vencimiento, la orden descargable y el acceso a pago. Cuando se confirma el cobro, abre el panel de matriculado, su horario y la constancia final. | [10 · Constancia](../pantallas/10-constancia-matricula.md), [22 · Panel matriculado](../pantallas/22-panel-estudiante-matriculado.md) |

El servidor guarda el avance como borrador persistente del estudiante, con recuperación desde su intranet al volver desde otro dispositivo. El borrador conserva ciclo, área, grupo y último paso hasta que se registra la reserva, se descarta o cierra su ventana de matrícula. Consulta la disponibilidad al retomar. Cambiar ciclo o área invalida el grupo previo si resulta incompatible. El estudiante puede guardar un borrador por periodo, editar la elección y explorar otras ofertas. Cada borrador consume cero plazas.

## Reglas de elegibilidad y cupo

- La cuenta debe estar activa y el perfil debe cumplir las exigencias de identidad, contacto, escolaridad y apoderado establecidas en el módulo de cuentas. El área debe estar habilitada en el ciclo, y el grupo tiene que estar operativo dentro de la ventana de matrícula.
- Cada estudiante puede tener como máximo una matrícula vigente por periodo. Las matrículas **RESERVADA** y **CONFIRMADA** son vigentes. Una reserva de otro periodo se acepta solo si las fechas y bloques de su grupo son compatibles con los horarios de las demás matrículas vigentes.
- La capacidad vendible es el cupo configurado para un grupo, limitado al aforo de las aulas de sus bloques. **Vacantes libres = capacidad vendible − matrículas confirmadas − reservas vigentes**. Se cuentan las reservas protegidas por un comprobante en revisión.
- La inscripción comprueba cupo, calendario, elegibilidad, precio y duplicados en una transacción. Una segunda petición equivalente del mismo estudiante devuelve su matrícula. Si dos estudiantes intentan ocupar la última plaza, gana la primera transacción confirmada. La otra solicitud vuelve a elegir grupo con el borrador intacto.
- El importe vigente se toma del ciclo al reservar. Si difiere del importe revisado, el portal muestra el nuevo monto y vuelve a pedir confirmación antes de ocupar la plaza. El precio académico se muestra con su unidad, por mes o por ciclo. El plan de cuotas, cuando exista, se muestra como información académica.

## Estados de matrícula

| Estado | Qué significa | Transición |
| --- | --- | --- |
| **RESERVADA** | Se asignaron código y plaza temporal. La reserva vence al menor de 48 horas desde la creación o el cierre de matrícula. | Pasa a **CONFIRMADA** al validar el cobro total, a **VENCIDA** al agotar el plazo aplicable o a **ANULADA** por cancelación autorizada. |
| **CONFIRMADA** | La matrícula está pagada y su plaza sigue ocupada. Se habilitan la constancia, agenda y recursos de su grupo. | Pasa a **ANULADA** si se aprueba su cancelación. El cambio de grupo conserva el estado. |
| **VENCIDA** | Terminó el plazo de pago aplicable, se venció el cargo y se liberó la plaza. | El estudiante puede empezar una matrícula nueva si la oferta sigue abierta. Un pago recibido tarde entra a conciliación. |
| **ANULADA** | Una acción autorizada cerró la matrícula y liberó la plaza. El historial conserva motivo y responsable. | Un nuevo ingreso crea una matrícula nueva. Si existió un cobro, su liquidación sigue el procedimiento financiero. |

Un comprobante recibido dentro del plazo protege la reserva hasta resolverse. La primera observación permite corregir hasta la hora que resulte mayor entre el vencimiento vigente y 24 horas desde la observación. Las observaciones siguientes mantienen ese límite. La protección termina con la resolución o el retiro del comprobante y el plazo se aplica según las [reglas de pago](04-pagos.md). La fecha visible se muestra en hora de Lima, con día, hora y estado de revisión. Un aviso en el portal y el correo registran reserva, vencimiento, observación, confirmación y anulación.

## Matrícula presencial y cambios

- Personal administrativo coteja el DNI del estudiante en sede, localiza el perfil o lo registra mediante el formulario de admisión y consigna el canal presencial. Si el estudiante aún no usa la intranet, recibe una invitación vinculada a su DNI. Puede verificar el correo al activarla. El alta manual aplica los mismos requisitos de verificación, apoderado, periodo, oferta, aforo, horarios y precio antes de reservar.
- El estudiante solicita el traslado de una matrícula confirmada desde el detalle de matrícula o en sede. Personal administrativo de origen registra el trámite y valida que el destino pertenezca al mismo ciclo y sea compatible con el área, el horario y el costo original. Para una reserva impaga, el estudiante puede anular y reservar otro grupo dentro de la ventana publicada. El personal solicita autorización de Administrador antes de pasar a Coordinación si el traslado cruza sedes o se hace después de iniciadas las clases.
- En el flujo de traslado confirmado, Personal administrativo registra el grupo solicitado y el motivo. Coordinador académico con ámbito en la sede de destino valida la solicitud y la aprueba. La aprobación habilita la ejecución para Personal administrativo y la plaza de origen sigue ocupada hasta que esta se complete. Al ejecutar, el servidor revalida sede, grupo, horario y cupo, toma la plaza de destino y libera la de origen en la misma transacción. Si el cupo se agotó o apareció un cruce, conserva el grupo original e informa el conflicto. En un traslado entre sedes, la solicitud conserva los datos de ambas y la ejecución corresponde a Personal administrativo de la sede de origen. El portal comunica el resultado al estudiante y emite una versión actualizada de la constancia si procede.
- El estudiante puede anular su propia reserva mientras el cargo esté impago, sin comprobante en revisión ni intento de proveedor aún cobrable. Personal administrativo puede anular una reserva en su ámbito con idénticas reglas y motivo. Para una matrícula confirmada, Personal administrativo registra la solicitud, Administrador decide con motivo y cualquier devolución se trata según las reglas financieras.

## Documentos y verificación

- La orden de reserva muestra código, sede, grupo, cargo, plazo e indicación de reserva pendiente. Está disponible mientras la reserva está vigente. El historial conserva el código y las fechas después de vencerse o anularse.
- La constancia PDF se genera tras la confirmación. Incluye código institucional, nombre, ciclo, área, grupo, sede, horario, fechas, emisión y QR. Es un documento académico. El comprobante interno del pago se descarga por separado.
- El QR abre una verificación por identificador aleatorio que muestra únicamente institución, código, ciclo, fecha de emisión y vigencia. La versión anterior se marca sustituida si cambió el grupo. Una matrícula anulada invalida sus constancias. El propietario y el personal autorizado pueden consultar el historial de documentos.

## Criterios de aceptación

- Un estudiante cierra la pestaña en cualquier paso y puede retomar su borrador desde la intranet.
- Con una sola plaza libre, las confirmaciones simultáneas crean una reserva. La otra solicitud recibe alternativas y conserva el resto de sus datos.
- La reserva pendiente libera cupo al vencer. Un comprobante oportuno mantiene la plaza hasta la decisión, incluso si llega el vencimiento mientras se revisa.
- Una notificación de pago tardía deja la matrícula vencida e inicia conciliación. Una aprobación válida del total confirma una sola matrícula y emite una sola constancia vigente.
- Un traslado confirmado mantiene la plaza antigua hasta completar la asignación nueva. Su historial identifica quién solicitó, quién aprobó y quién ejecutó el cambio.
