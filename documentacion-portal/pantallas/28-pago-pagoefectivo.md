# 28 · Pago · PagoEfectivo

Entregar el código CIP para pagar fuera de la intranet.

[Módulo Pago de matrícula](../modulos/04-pagos.md) · [Abrir en Figma](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-47) · [Captura completa](../capturas/pantallas/28-pago-pagoefectivo.png) · [Capas en ZIP](../capturas/capas/28-pago-pagoefectivo.zip)

## Comportamiento del portal

- Culqi/PagoEfectivo emite el CIP vinculado a la obligación. Se muestra el código, importe, instrucciones de pago y vencimiento aplicable. Puede copiarse o descargarse para pagar en un canal del proveedor.
- Los reintentos recuperan el CIP que siga vigente. Al vencer, la pantalla permite pedir otro código si la reserva aún está vigente y la obligación es pagable.
- La confirmación llega al backend por el proveedor. Mientras se procesa, el estudiante puede volver al panel para consultar el estado real de su obligación.

## Diseño del prototipo

- El diseño muestra código, vencimiento, importe y empresa, además de instrucciones de pago en banca y agentes.
- Aparecen copiar código, descargar PDF, enviar por correo y volver al panel. «Cambiar» vuelve al selector de método.

### Detalle de diseño — Código CIP

![Código CIP](../capturas/detalles/28-pago-pagoefectivo.png)

## Capas principales

La lista respeta la jerarquía directa del marco en Figma. El ZIP contiene un índice con sus capas anidadas, la relación con el nodo padre y la imagen de cada capa.

| Capa | Tipo | Capas directas internas |
| --- | --- | --- |
| [Barra del estudiante](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-619) | Marco | 12 |
| [Grupo](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-679) | Marco | 2 |
| [Paga con PagoEfectivo](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-685) | Texto | 0 |
| [Generamos tu código CIP. Úsalo para paga](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-686) | Texto | 0 |
| [Código CIP](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-687) | Marco | 13 |
| [¿Dónde pagar?](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-716) | Texto | 0 |
| [Dónde pagar / Banca móvil o por internet](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-717) | Marco | 8 |
| [Dónde pagar / Agentes y bodegas](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-729) | Marco | 8 |
| [Nota](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-743) | Marco | 2 |
| [Botón / Descargar código (PDF)](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-749) | Marco | 2 |
| [Botón / Enviar a mi correo](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-755) | Marco | 2 |
| [Botón / Volver a mi panel](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-760) | Marco | 2 |
| [Resumen del pago](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-766) | Marco | 19 |

## Interacciones del prototipo en Figma

La tabla conserva las interacciones de Figma como referencia histórica. El apartado «Comportamiento del portal» define la navegación y las reglas que se implementarán.

| Sección | Control | Acción | Destino |
| --- | --- | --- | --- |
| Barra del estudiante | [Logo Nuevo Horizonte](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-621) | Abrir vista | [06 · Panel del estudiante](06-panel-estudiante.md) |
| Barra del estudiante | [Menú / Mi panel](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-631) | Abrir vista | [06 · Panel del estudiante](06-panel-estudiante.md) |
| Barra del estudiante | [Menú / Matrícula](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-637) | Abrir vista | [07 · Matrícula · Paso 1 · Ciclo y área](07-matricula-ciclo-area.md) |
| Barra del estudiante | [Menú / Mi horario](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-644) | Abrir vista | [22 · Panel del estudiante · Matriculado](22-panel-estudiante-matriculado.md) |
| Barra del estudiante | [Menú / Oferta académica](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-652) | Abrir vista | [02 · Oferta académica](02-oferta-academica.md) |
| Barra del estudiante | [Menú / Mi perfil](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-658) | Abrir vista | [11 · Mi perfil](11-mi-perfil.md) |
| Barra del estudiante | [Cerrar sesión](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-673) | Abrir vista | [01 · Inicio](01-inicio.md) |
| Grupo | [Grupo](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-679) | Abrir vista | [25 · Pago · Método de pago](25-pago-metodos.md) |
| Botón / Volver a mi panel | [Botón / Volver a mi panel](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-760) | Abrir vista | [22 · Panel del estudiante · Matriculado](22-panel-estudiante-matriculado.md) |
| Resumen del pago | [Cambiar](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-801) | Abrir vista | [25 · Pago · Método de pago](25-pago-metodos.md) |

Vistas del prototipo que enlazan a esta pantalla

[25 · Pago · Método de pago](25-pago-metodos.md).

## Captura completa

![28 · Pago · PagoEfectivo](../capturas/pantallas/28-pago-pagoefectivo.png)
