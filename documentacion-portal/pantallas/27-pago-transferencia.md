# 27 · Pago · Transferencia bancaria

Mostrar datos de transferencia y recibir un voucher para revisión.

[Módulo Pago de matrícula](../modulos/04-pagos.md) · [Abrir en Figma](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-46) · [Captura completa](../capturas/pantallas/27-pago-transferencia.png) · [Capas en ZIP](../capturas/capas/27-pago-transferencia.zip)

## Comportamiento del portal

- Se muestran las cuentas de la academia habilitadas para el pago. El formulario solicita banco de origen, fecha, número de operación, importe y voucher. Acepta JPG, PNG o PDF de hasta 5 MB y guarda el archivo en acceso privado.
- Al enviar el voucher se verifica el importe de la obligación y la referencia. Un voucher recibido a tiempo cambia a EN_VALIDACION y conserva el cupo hasta revisión.
- Personal administrativo de la sede compara importe, fecha y referencia con los movimientos de la academia. La vista de seguimiento muestra el resultado y permite corregir una observación cuando corresponde.

## Diseño del prototipo

- Presenta cuentas de la academia y un formulario con banco de origen, número de operación, fecha, monto y comprobante.
- La maqueta muestra un ejemplo de archivo cargado y formatos JPG, PNG o PDF. El control de envío abre la vista de comprobante en validación.

### Detalle de diseño — Registro de la transferencia

![Registro de la transferencia](../capturas/detalles/27-pago-transferencia.png)

## Capas principales

La lista respeta la jerarquía directa del marco en Figma. El ZIP contiene un índice con sus capas anidadas, la relación con el nodo padre y la imagen de cada capa.

| Capa | Tipo | Capas directas internas |
| --- | --- | --- |
| [Barra del estudiante](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-401) | Marco | 12 |
| [Grupo](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-460) | Marco | 2 |
| [Transferencia bancaria](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-466) | Texto | 0 |
| [Transfiere el monto exacto y registra lo](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-467) | Texto | 0 |
| [Cuentas de la academia](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-468) | Marco | 5 |
| [Registro de la transferencia](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-519) | Marco | 10 |
| [Resumen del pago](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-584) | Marco | 19 |

## Interacciones del prototipo en Figma

La tabla conserva las interacciones de Figma como referencia histórica. El apartado «Comportamiento del portal» define la navegación y las reglas que se implementarán.

| Sección | Control | Acción | Destino |
| --- | --- | --- | --- |
| Barra del estudiante | [Logo Nuevo Horizonte](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-403) | Abrir vista | [06 · Panel del estudiante](06-panel-estudiante.md) |
| Barra del estudiante | [Menú / Mi panel](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-412) | Abrir vista | [06 · Panel del estudiante](06-panel-estudiante.md) |
| Barra del estudiante | [Menú / Matrícula](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-418) | Abrir vista | [07 · Matrícula · Paso 1 · Ciclo y área](07-matricula-ciclo-area.md) |
| Barra del estudiante | [Menú / Mi horario](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-425) | Abrir vista | [22 · Panel del estudiante · Matriculado](22-panel-estudiante-matriculado.md) |
| Barra del estudiante | [Menú / Oferta académica](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-433) | Abrir vista | [02 · Oferta académica](02-oferta-academica.md) |
| Barra del estudiante | [Menú / Mi perfil](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-439) | Abrir vista | [11 · Mi perfil](11-mi-perfil.md) |
| Barra del estudiante | [Cerrar sesión](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-454) | Abrir vista | [01 · Inicio](01-inicio.md) |
| Grupo | [Grupo](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-460) | Abrir vista | [25 · Pago · Método de pago](25-pago-metodos.md) |
| Registro de la transferencia | [Botón / Enviar comprobante](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-578) | Abrir vista | [31 · Pago · Comprobante en validación](31-pago-comprobante-validacion.md) |
| Resumen del pago | [Cambiar](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-613) | Abrir vista | [25 · Pago · Método de pago](25-pago-metodos.md) |

Vistas del prototipo que enlazan a esta pantalla

[25 · Pago · Método de pago](25-pago-metodos.md), [31 · Pago · Comprobante en validación](31-pago-comprobante-validacion.md).

## Captura completa

![27 · Pago · Transferencia bancaria](../capturas/pantallas/27-pago-transferencia.png)
