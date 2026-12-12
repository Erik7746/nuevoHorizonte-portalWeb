# 31 · Pago · Comprobante en validación

Informar que se recibió una transferencia y mostrar su avance de revisión.

[Módulo Pago de matrícula](../modulos/04-pagos.md) · [Abrir en Figma](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-50) · [Captura completa](../capturas/pantallas/31-pago-comprobante-validacion.png) · [Capas en ZIP](../capturas/capas/31-pago-comprobante-validacion.zip)

## Comportamiento del portal

- El estado EN_VALIDACION muestra fecha de envío, referencia y archivo registrado. La bandeja del personal presenta como objetivo procesar un voucher en un día hábil.
- Si la revisión encuentra un problema, el estado OBSERVADO muestra el motivo y la acción «Corregir comprobante». La primera observación fija la fecha límite en el mayor valor entre el vencimiento vigente y 24 horas desde la observación.
- El reenvío conserva el historial de intentos y vuelve a EN_VALIDACION. Si se confirma el abono, la obligación pasa a PAGADO y se habilitan comprobante y constancia. Cuando vence el plazo sin una corrección válida se muestra el vencimiento y la liberación del cupo.

## Diseño del prototipo

- La línea de estado muestra comprobante enviado, en validación y futuro pago confirmado. El resumen incluye banco, operación, monto y nombre del archivo.
- «Corregir comprobante» regresa al formulario de transferencia y «Ir a mi panel» abre el panel matriculado.

### Detalle de diseño — Estado del pago

![Estado del pago](../capturas/detalles/31-pago-comprobante-validacion.png)

## Capas principales

La lista respeta la jerarquía directa del marco en Figma. El ZIP contiene un índice con sus capas anidadas, la relación con el nodo padre y la imagen de cada capa.

| Capa | Tipo | Capas directas internas |
| --- | --- | --- |
| [Barra del estudiante](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-1143) | Marco | 12 |
| [En validación](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-1202) | Marco | 1 |
| [Recibimos tu comprobante](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-1206) | Texto | 0 |
| [Validaremos tu transferencia en un máxim](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-1207) | Texto | 0 |
| [Estado del pago](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-1208) | Marco | 12 |
| [Datos de la transferencia](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-1226) | Marco | 8 |
| [Botón / Corregir comprobante](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-1235) | Marco | 2 |
| [Botón / Ir a mi panel](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-1242) | Marco | 2 |

## Interacciones del prototipo en Figma

La tabla conserva las interacciones de Figma como referencia histórica. El apartado «Comportamiento del portal» define la navegación y las reglas que se implementarán.

| Sección | Control | Acción | Destino |
| --- | --- | --- | --- |
| Barra del estudiante | [Logo Nuevo Horizonte](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-1145) | Abrir vista | [06 · Panel del estudiante](06-panel-estudiante.md) |
| Barra del estudiante | [Menú / Mi panel](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-1154) | Abrir vista | [06 · Panel del estudiante](06-panel-estudiante.md) |
| Barra del estudiante | [Menú / Matrícula](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-1160) | Abrir vista | [07 · Matrícula · Paso 1 · Ciclo y área](07-matricula-ciclo-area.md) |
| Barra del estudiante | [Menú / Mi horario](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-1167) | Abrir vista | [22 · Panel del estudiante · Matriculado](22-panel-estudiante-matriculado.md) |
| Barra del estudiante | [Menú / Oferta académica](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-1175) | Abrir vista | [02 · Oferta académica](02-oferta-academica.md) |
| Barra del estudiante | [Menú / Mi perfil](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-1181) | Abrir vista | [11 · Mi perfil](11-mi-perfil.md) |
| Barra del estudiante | [Cerrar sesión](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-1196) | Abrir vista | [01 · Inicio](01-inicio.md) |
| Botón / Corregir comprobante | [Botón / Corregir comprobante](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-1235) | Abrir vista | [27 · Pago · Transferencia bancaria](27-pago-transferencia.md) |
| Botón / Ir a mi panel | [Botón / Ir a mi panel](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-1242) | Abrir vista | [22 · Panel del estudiante · Matriculado](22-panel-estudiante-matriculado.md) |

Vistas del prototipo que enlazan a esta pantalla

[27 · Pago · Transferencia bancaria](27-pago-transferencia.md).

## Captura completa

![31 · Pago · Comprobante en validación](../capturas/pantallas/31-pago-comprobante-validacion.png)
