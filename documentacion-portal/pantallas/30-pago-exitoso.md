# 30 · Pago · Pago exitoso

Confirmar un pago y entregar los datos de su comprobante.

[Módulo Pago de matrícula](../modulos/04-pagos.md) · [Abrir en Figma](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-49) · [Captura completa](../capturas/pantallas/30-pago-exitoso.png) · [Capas en ZIP](../capturas/capas/30-pago-exitoso.zip)

## Comportamiento del portal

- Se muestra cuando la obligación está PAGADO, independientemente del método. El comprobante interno incluye número, matrícula asociada, concepto, método, importe en PEN, fecha y referencia.
- La descarga verifica el acceso a ese documento. Desde aquí se abre el panel académico y la constancia de la matrícula CONFIRMADA.
- Mientras el servidor espera la confirmación de un proveedor o la revisión manual de una transferencia, el portal presenta el estado de seguimiento.

## Diseño del prototipo

- El ejemplo de Yape muestra número de comprobante, referencia de operación, fecha, método, concepto, matrícula y total pagado.
- La pantalla ofrece descargar el comprobante e ir al panel matriculado. El mensaje indica que la matrícula está pagada y activa.

### Detalle de diseño — Comprobante de pago

![Comprobante de pago](../capturas/detalles/30-pago-exitoso.png)

## Capas principales

La lista respeta la jerarquía directa del marco en Figma. El ZIP contiene un índice con sus capas anidadas, la relación con el nodo padre y la imagen de cada capa.

| Capa | Tipo | Capas directas internas |
| --- | --- | --- |
| [Barra del estudiante](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-1040) | Marco | 12 |
| [Éxito](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-1099) | Marco | 1 |
| [¡Pago realizado con éxito!](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-1102) | Texto | 0 |
| [Tu matrícula está pagada y activa. Envia](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-1103) | Texto | 0 |
| [Comprobante de pago](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-1104) | Marco | 20 |
| [Botón / Descargar comprobante](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-1131) | Marco | 2 |
| [Botón / Ir a mi panel](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-1137) | Marco | 2 |

## Interacciones del prototipo en Figma

La tabla conserva las interacciones de Figma como referencia histórica. El apartado «Comportamiento del portal» define la navegación y las reglas que se implementarán.

| Sección | Control | Acción | Destino |
| --- | --- | --- | --- |
| Barra del estudiante | [Logo Nuevo Horizonte](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-1042) | Abrir vista | [06 · Panel del estudiante](06-panel-estudiante.md) |
| Barra del estudiante | [Menú / Mi panel](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-1051) | Abrir vista | [06 · Panel del estudiante](06-panel-estudiante.md) |
| Barra del estudiante | [Menú / Matrícula](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-1057) | Abrir vista | [07 · Matrícula · Paso 1 · Ciclo y área](07-matricula-ciclo-area.md) |
| Barra del estudiante | [Menú / Mi horario](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-1064) | Abrir vista | [22 · Panel del estudiante · Matriculado](22-panel-estudiante-matriculado.md) |
| Barra del estudiante | [Menú / Oferta académica](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-1072) | Abrir vista | [02 · Oferta académica](02-oferta-academica.md) |
| Barra del estudiante | [Menú / Mi perfil](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-1078) | Abrir vista | [11 · Mi perfil](11-mi-perfil.md) |
| Barra del estudiante | [Cerrar sesión](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-1093) | Abrir vista | [01 · Inicio](01-inicio.md) |
| Botón / Ir a mi panel | [Botón / Ir a mi panel](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-1137) | Abrir vista | [22 · Panel del estudiante · Matriculado](22-panel-estudiante-matriculado.md) |

Vistas del prototipo que enlazan a esta pantalla

[26 · Pago · Yape](26-pago-yape.md).

## Captura completa

![30 · Pago · Pago exitoso](../capturas/pantallas/30-pago-exitoso.png)
