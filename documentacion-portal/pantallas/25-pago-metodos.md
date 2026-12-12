# 25 · Pago · Método de pago

Elegir el método para pagar el importe de la matrícula registrada.

[Módulo Pago de matrícula](../modulos/04-pagos.md) · [Abrir en Figma](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-44) · [Captura completa](../capturas/pantallas/25-pago-metodos.png) · [Capas en ZIP](../capturas/capas/25-pago-metodos.zip)

## Comportamiento del portal

- La pantalla abre la obligación pendiente de la reserva vigente y, si procede, la corrección de una obligación observada. Muestra moneda PEN, concepto, total, vencimiento y métodos habilitados por la academia. La mensualidad se informa durante la matrícula.
- Transferencia y pago presencial en caja se registran en el portal. Yape y PagoEfectivo aparecen cuando Culqi está configurado, habilitado y certificado para producción. El estudiante elige entre los métodos visibles.
- Si hay una operación en validación, se ofrece su seguimiento. Al atender el pago, la API vuelve a comprobar la vigencia de la reserva y el importe de la obligación.

## Diseño del prototipo

- Yape aparece seleccionado. Las alternativas son transferencia bancaria, PagoEfectivo y caja, cada una con un texto que describe el tipo de confirmación.
- El resumen reúne concepto, código, fecha límite, subtotal, comisión y total. El ejemplo muestra S/ 50.00 de total.
- Las cuatro tarjetas abren sus vistas. «Continuar con Yape» también abre Yape.

### Detalle de diseño — Método / Yape

![Método / Yape](../capturas/detalles/25-pago-metodos.png)

## Capas principales

La lista respeta la jerarquía directa del marco en Figma. El ZIP contiene un índice con sus capas anidadas, la relación con el nodo padre y la imagen de cada capa.

| Capa | Tipo | Capas directas internas |
| --- | --- | --- |
| [Barra del estudiante](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-51) | Marco | 12 |
| [Grupo](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-110) | Marco | 2 |
| [Pago de matrícula](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-116) | Texto | 0 |
| [Elige el método que te resulte más cómod](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-117) | Texto | 0 |
| [Métodos de pago](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-118) | Texto | 0 |
| [Método / Yape](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-119) | Marco | 6 |
| [Método / Transferencia bancaria](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-133) | Marco | 6 |
| [Método / PagoEfectivo](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-151) | Marco | 6 |
| [Método / Pago en caja](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-174) | Marco | 6 |
| [Nota](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-189) | Marco | 2 |
| [Botón / Continuar con Yape](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-195) | Marco | 2 |
| [Resumen del pago](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-201) | Marco | 18 |

## Interacciones del prototipo en Figma

La tabla conserva las interacciones de Figma como referencia histórica. El apartado «Comportamiento del portal» define la navegación y las reglas que se implementarán.

| Sección | Control | Acción | Destino |
| --- | --- | --- | --- |
| Barra del estudiante | [Logo Nuevo Horizonte](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-53) | Abrir vista | [06 · Panel del estudiante](06-panel-estudiante.md) |
| Barra del estudiante | [Menú / Mi panel](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-62) | Abrir vista | [06 · Panel del estudiante](06-panel-estudiante.md) |
| Barra del estudiante | [Menú / Matrícula](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-68) | Abrir vista | [07 · Matrícula · Paso 1 · Ciclo y área](07-matricula-ciclo-area.md) |
| Barra del estudiante | [Menú / Mi horario](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-75) | Abrir vista | [22 · Panel del estudiante · Matriculado](22-panel-estudiante-matriculado.md) |
| Barra del estudiante | [Menú / Oferta académica](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-83) | Abrir vista | [02 · Oferta académica](02-oferta-academica.md) |
| Barra del estudiante | [Menú / Mi perfil](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-89) | Abrir vista | [11 · Mi perfil](11-mi-perfil.md) |
| Barra del estudiante | [Cerrar sesión](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-104) | Abrir vista | [01 · Inicio](01-inicio.md) |
| Grupo | [Grupo](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-110) | Abrir vista | [22 · Panel del estudiante · Matriculado](22-panel-estudiante-matriculado.md) |
| Método / Yape | [Método / Yape](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-119) | Abrir vista | [26 · Pago · Yape](26-pago-yape.md) |
| Método / Transferencia bancaria | [Método / Transferencia bancaria](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-133) | Abrir vista | [27 · Pago · Transferencia bancaria](27-pago-transferencia.md) |
| Método / PagoEfectivo | [Método / PagoEfectivo](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-151) | Abrir vista | [28 · Pago · PagoEfectivo](28-pago-pagoefectivo.md) |
| Método / Pago en caja | [Método / Pago en caja](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-174) | Abrir vista | [29 · Pago · En caja](29-pago-caja.md) |
| Botón / Continuar con Yape | [Botón / Continuar con Yape](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-195) | Abrir vista | [26 · Pago · Yape](26-pago-yape.md) |

Vistas del prototipo que enlazan a esta pantalla

[10 · Constancia de matrícula](10-constancia-matricula.md), [22 · Panel del estudiante · Matriculado](22-panel-estudiante-matriculado.md), [26 · Pago · Yape](26-pago-yape.md), [27 · Pago · Transferencia bancaria](27-pago-transferencia.md), [28 · Pago · PagoEfectivo](28-pago-pagoefectivo.md), [29 · Pago · En caja](29-pago-caja.md).

## Captura completa

![25 · Pago · Método de pago](../capturas/pantallas/25-pago-metodos.png)
