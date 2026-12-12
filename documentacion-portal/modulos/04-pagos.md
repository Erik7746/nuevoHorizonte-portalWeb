# Pagos y caja

El cargo de matrícula se crea al reservar una vacante. El estudiante ve el concepto, código, ciclo, monto y hora de vencimiento en su panel y en la orden de reserva. El portal cobra solo el cargo de matrícula, en soles y en un único pago por el total. El precio base es S/ 50.00 y puede configurarse por ciclo. El precio de una reserva existente se conserva como dato histórico. El precio académico por mes o por ciclo y el plan de cuotas se muestran como información. La academia asume las comisiones del proveedor y el estudiante paga el total indicado por el portal.

## Métodos disponibles

| Método | Recorrido del estudiante | Confirmación |
| --- | --- | --- |
| Yape por Culqi Checkout | Abre el checkout oficial para ingresar el teléfono y el código de aprobación. El portal muestra el estado de la operación cuando vuelve del proveedor. | El backend verifica el cobro, importe, moneda y vínculo con el cargo mediante Culqi. [Tokens Yape](https://docs.culqi.com/es/documentacion/pagos-online/cargo-unico/tokens-yape/) |
| Transferencia bancaria | Consulta los datos oficiales de la cuenta y registra banco, fecha, número de operación, importe y archivo del voucher. | Personal administrativo de la sede contrasta el abono con el registro de la cuenta receptora, revisa evidencia y confirma u observa con motivo. |
| PagoEfectivo por Culqi | Solicita una orden. El portal muestra el CIP recibido, su vigencia, importe, instrucciones y opción de copiarlo. | El backend verifica la orden pagada y la vincula con el cargo. Un código emitido deja la matrícula reservada hasta que se confirme el cobro. [Órdenes de PagoEfectivo](https://docs.culqi.com/es/documentacion/pagos-online/ordenes-de-pago/pago-efectivo/) |
| Pago presencial en caja | Descarga o muestra el código de reserva y presenta su DNI en la caja de la sede indicada. | Personal administrativo con permiso para caja verifica el código y registra el cobro por efectivo o POS autorizado por la sede. Se captura la referencia del POS cuando corresponda. |

Caja y transferencia se configuran durante el alta de cada sede. El código de caja se puede consultar sin impresión. Yape y PagoEfectivo forman parte del alcance inicial y aparecen cuando el Administrador habilita la integración operativa y las credenciales están configuradas en el backend. El selector muestra solo métodos habilitados para el cargo y conserva la situación del último intento. Las cuentas, horarios de caja y textos de pago son parámetros operativos de la academia. El estudiante nunca introduce una clave bancaria o código Yape dentro de un formulario propio del portal.

## Estados del cargo y del intento

Cada matrícula reservada tiene un cargo. Los intentos o movimientos identifican su método y referencia y se mantienen para auditoría. Un cargo admite una única aplicación exitosa por el total. Un intento fallido, observado o vencido puede dar paso a otro intento mientras el cargo y la reserva lo permitan.

| Estado del cargo | Condición | Resultado |
| --- | --- | --- |
| **PENDIENTE** | Se creó el cargo y falta un pago válido. | Se pueden elegir métodos e iniciar o retomar un intento habilitado. |
| **EN_VALIDACION** | Se recibió un voucher antes del vencimiento y está en revisión. | La plaza queda protegida hasta una decisión. El estudiante ve el comprobante y el estado de revisión. |
| **OBSERVADO** | Hay un error subsanable en la referencia, los datos, el importe o el respaldo. | La pantalla muestra un motivo claro, el plazo vigente y cómo corregirlo. |
| **PAGADO** | Se verificó y aplicó el pago total. | La misma operación confirma la matrícula y deja disponible su constancia. |
| **VENCIDO** | El plazo de la reserva terminó sin pago aprobado ni revisión activa. | Se libera el cupo. Un pago que llegue después se trata como incidencia financiera. |
| **ANULADO** | Se canceló la reserva y el cargo seguía impago. | Se cierran los intentos abiertos que procedan y se conserva el historial. |

Un intento conserva su identificador, medio, momento, importe y referencia. La bandeja distingue el intento abierto, el que espera revisión, el observado, el pagado, el fallido, el cancelado o el vencido. Se evita que el mismo intento se confirme más de una vez. Un cargo que ya quedó pagado conserva ese registro aunque se anule la matrícula o se tramite una devolución.

## Validación y recuperación

1. Para transferencia, se admite un archivo de hasta 5 MB en PDF, PNG o JPEG. El sistema verifica el tipo real, protege el archivo y lo muestra solo al titular y a personal autorizado. La referencia se valida por método y cuenta o proveedor. La misma operación puede corregirse en el mismo cargo si una revisión anterior quedó observada. Se impide aplicar esa operación a varios cargos.
2. La revisión toma como objetivo un día hábil de atención, de lunes a viernes con los días inhábiles que configure la academia. La primera observación vence en el mayor de los dos plazos, el vigente y 24 horas desde la observación. Las siguientes conservan ese límite. Se registra quién observó, cuándo y por qué. Si el plazo vigente acaba sin un nuevo comprobante válido en revisión, se vence la matrícula. Los avisos en el panel y en el correo incluyen el plazo y el motivo visible.
3. Mientras un voucher está en revisión, el estudiante puede consultar su avance. Si hay un error urgente, puede pedir al personal que retire u observe el intento antes de cambiar de método. Con una orden de proveedor pendiente, puede consultar la orden y usar otro método tras su vencimiento o cancelación confirmada. Si el proveedor admite anular la orden, se comprueba ese resultado antes de abrir otra. Si la orden sigue cobrable, el selector explica cuándo podrá cambiar.
4. Los métodos con proveedor requieren confirmación desde el servidor. En una respuesta lenta, la pantalla muestra **Procesando** y recupera el resultado consultando el cargo. Un fallo de red permite retomar el mismo intento, sin crear otro cargo. El vencimiento mostrado coincide con el menor plazo aplicable del proveedor y de la reserva. Si el proveedor recibe un pago que el portal procesa después de liberar la plaza, se registra una incidencia para conciliación.
5. Personal administrativo registra el cobro de caja dentro de la sesión operativa de su sede. Guarda turno de caja, método de recepción, caja, titular del registro, importe y hora. La confirmación exige un cargo elegible y exacto. Al cierre se listan ingresos por medio, devoluciones y diferencias registradas. La apertura, el cierre y sus observaciones quedan auditados.
6. Si llega un pago tarde, duplicado o por importe incorrecto, queda separado del cargo que ya se aplicó. Personal administrativo recoge la referencia y abre una incidencia. Administrador decide con evidencia si corresponde devolución u otro ajuste autorizado. La resolución guarda motivo, fecha, actor y enlace al movimiento original. Una matrícula vencida se mantiene vencida y cualquier nueva reserva pasa por las reglas de cupo.
7. Los errores de registro se corrigen mediante un movimiento compensatorio autorizado. Una devolución requiere validar el pago de origen y registrar su evidencia. El cierre de la incidencia y el estado de matrícula son decisiones trazables por separado. El comprobante interno queda accesible al estudiante y al personal autorizado, con importe, fecha, medio y referencia abreviada.

## Pantallas y resultado

- El [selector de método](../pantallas/25-pago-metodos.md) conserva código, ciclo, monto y vencimiento. El [panel matriculado](../pantallas/22-panel-estudiante-matriculado.md) refleja el estado actual del backend.
- La [vista Yape](../pantallas/26-pago-yape.md) abre el checkout oficial y la [vista PagoEfectivo](../pantallas/28-pago-pagoefectivo.md) muestra el CIP. La [orden de caja](../pantallas/29-pago-caja.md) muestra la sede y el plazo para pagar.
- La [pantalla de transferencia](../pantallas/27-pago-transferencia.md) permite guardar y enviar evidencia. La [vista de validación](../pantallas/31-pago-comprobante-validacion.md) muestra el historial comprensible para el estudiante y la corrección si corresponde.
- La [vista de pago exitoso](../pantallas/30-pago-exitoso.md) muestra la confirmación y entrega el comprobante interno. La constancia académica vive en [Matrícula](03-matricula.md).

## Criterios de aceptación

- Un voucher enviado a tiempo protege el cupo. Si se observa, el estudiante ve el motivo y el plazo calculado con la regla de primera observación.
- Caja registra un único cobro válido y su arqueo concilia importes por medios y movimientos compensatorios. Un personal de otra sede requiere el permiso previsto para esa sede.
- Una aprobación del proveedor repetida solo actualiza una matrícula y un cargo. Un retorno del navegador a la pantalla de éxito muestra el estado real de la obligación.
- Cambiar de canal conserva todos los intentos. Volver a descargar el comprobante usa el mismo pago aplicado.
- Un abono recibido tras liberar una plaza genera una incidencia y permite devolver el dinero con autorización y evidencia.
