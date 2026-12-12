# 26 · Pago · Yape

Representar el pago con Yape mediante celular afiliado y código de aprobación.

[Módulo Pago de matrícula](../modulos/04-pagos.md) · [Abrir en Figma](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-45) · [Captura completa](../capturas/pantallas/26-pago-yape.png) · [Capas en ZIP](../capturas/capas/26-pago-yape.zip)

## Comportamiento del portal

- «Pagar con Yape» inicia Culqi Checkout con el importe y la referencia de la obligación emitida por el backend. El celular afiliado y el código de aprobación se introducen en el Checkout oficial de Culqi.
- El portal muestra estados de operación en preparación, confirmación, falla y reintento. Al regresar del Checkout, consulta el estado de la operación al backend antes de mostrar el comprobante.
- La confirmación validada del proveedor activa la matrícula y genera el comprobante interno. Si se cierra el Checkout o se rechaza el pago, se puede volver al selector mientras la reserva siga vigente.

## Diseño del prototipo

- Hay un campo de número de celular, un código de seis dígitos, instrucciones para obtenerlo y un aviso de seguridad.
- El resumen describe importe y método, con acceso para cambiarlo. El botón de pago abre el comprobante de éxito del prototipo.

### Detalle de diseño — Formulario Yape

![Formulario Yape](../capturas/detalles/26-pago-yape.png)

## Capas principales

La lista respeta la jerarquía directa del marco en Figma. El ZIP contiene un índice con sus capas anidadas, la relación con el nodo padre y la imagen de cada capa.

| Capa | Tipo | Capas directas internas |
| --- | --- | --- |
| [Barra del estudiante](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-224) | Marco | 12 |
| [Grupo](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-283) | Marco | 2 |
| [Pagar con Yape](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-289) | Texto | 0 |
| [Ingresa tu celular afiliado a Yape y el ](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-290) | Texto | 0 |
| [Formulario Yape](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-291) | Marco | 12 |
| [Resumen del pago](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-369) | Marco | 19 |

## Interacciones del prototipo en Figma

La tabla conserva las interacciones de Figma como referencia histórica. El apartado «Comportamiento del portal» define la navegación y las reglas que se implementarán.

| Sección | Control | Acción | Destino |
| --- | --- | --- | --- |
| Barra del estudiante | [Logo Nuevo Horizonte](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-226) | Abrir vista | [06 · Panel del estudiante](06-panel-estudiante.md) |
| Barra del estudiante | [Menú / Mi panel](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-235) | Abrir vista | [06 · Panel del estudiante](06-panel-estudiante.md) |
| Barra del estudiante | [Menú / Matrícula](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-241) | Abrir vista | [07 · Matrícula · Paso 1 · Ciclo y área](07-matricula-ciclo-area.md) |
| Barra del estudiante | [Menú / Mi horario](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-248) | Abrir vista | [22 · Panel del estudiante · Matriculado](22-panel-estudiante-matriculado.md) |
| Barra del estudiante | [Menú / Oferta académica](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-256) | Abrir vista | [02 · Oferta académica](02-oferta-academica.md) |
| Barra del estudiante | [Menú / Mi perfil](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-262) | Abrir vista | [11 · Mi perfil](11-mi-perfil.md) |
| Barra del estudiante | [Cerrar sesión](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-277) | Abrir vista | [01 · Inicio](01-inicio.md) |
| Grupo | [Grupo](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-283) | Abrir vista | [25 · Pago · Método de pago](25-pago-metodos.md) |
| Formulario Yape | [Botón / Pagar S/ 50.00 con Yape](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-339) | Abrir vista | [30 · Pago · Pago exitoso](30-pago-exitoso.md) |
| Resumen del pago | [Cambiar](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-394) | Abrir vista | [25 · Pago · Método de pago](25-pago-metodos.md) |

Vistas del prototipo que enlazan a esta pantalla

[25 · Pago · Método de pago](25-pago-metodos.md).

## Captura completa

![26 · Pago · Yape](../capturas/pantallas/26-pago-yape.png)
