# 10 · Constancia de matrícula

Entregar evidencia de la matrícula registrada y orientar sobre el pago y el inicio de clases.

[Módulo Matrícula en línea](../modulos/03-matricula.md) · [Abrir en Figma](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-12) · [Captura completa](../capturas/pantallas/10-constancia-matricula.png) · [Capas en ZIP](../capturas/capas/10-constancia-matricula.zip)

## Comportamiento del portal

- Al confirmarse la reserva se muestra una orden con el código de matrícula, ciclo, grupo, sede, aula, horario, importe, vencimiento y botón de pago. El estado se refleja en el panel.
- La constancia de matrícula se habilita con matrícula CONFIRMADA. Se genera un PDF imprimible con código único, datos del estudiante y de su grupo, y un QR para `/verificar-constancia/:token`, que muestra institución, código, ciclo, fecha de emisión y vigencia.
- El estudiante puede anular una reserva impaga desde el panel cuando no tiene un voucher en revisión ni un intento digital todavía cobrable. El comprobante que acredita el pago se consulta por separado en [Pago exitoso](30-pago-exitoso.md).

## Diseño del prototipo

- La constancia contiene código, datos del estudiante, grupo, horario, sede, aula, inicio de clases, QR y firma institucional visual.
- El diseño ofrece descargar PDF, imprimir, ir al panel o regresar al inicio. El bloque de próximos pasos menciona pago, materiales y primera clase.
- El botón de S/ 50.00 y el elemento «Paga tu matrícula» abren Método de pago.

### Detalle de diseño — Constancia de matrícula (documento)

![Constancia de matrícula (documento)](../capturas/detalles/10-constancia-matricula.png)

## Capas principales

La lista respeta la jerarquía directa del marco en Figma. El ZIP contiene un índice con sus capas anidadas, la relación con el nodo padre y la imagen de cada capa.

| Capa | Tipo | Capas directas internas |
| --- | --- | --- |
| [Barra del estudiante](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-529) | Marco | 12 |
| [Pasos de matrícula](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2576) | Marco | 15 |
| [Éxito](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2599) | Marco | 3 |
| [Constancia de matrícula (documento)](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2605) | Marco | 36 |
| [Acciones](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2702) | Marco | 6 |
| [Próximos pasos](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2728) | Marco | 10 |

## Interacciones del prototipo en Figma

La tabla conserva las interacciones de Figma como referencia histórica. El apartado «Comportamiento del portal» define la navegación y las reglas que se implementarán.

| Sección | Control | Acción | Destino |
| --- | --- | --- | --- |
| Barra del estudiante | [Logo Nuevo Horizonte](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-531) | Abrir vista | [06 · Panel del estudiante](06-panel-estudiante.md) |
| Barra del estudiante | [Menú / Mi panel](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-540) | Abrir vista | [06 · Panel del estudiante](06-panel-estudiante.md) |
| Barra del estudiante | [Menú / Matrícula](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-546) | Abrir vista | [07 · Matrícula · Paso 1 · Ciclo y área](07-matricula-ciclo-area.md) |
| Barra del estudiante | [Menú / Mi horario](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-553) | Abrir vista | [22 · Panel del estudiante · Matriculado](22-panel-estudiante-matriculado.md) |
| Barra del estudiante | [Menú / Oferta académica](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-561) | Abrir vista | [02 · Oferta académica](02-oferta-academica.md) |
| Barra del estudiante | [Menú / Mi perfil](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-567) | Abrir vista | [11 · Mi perfil](11-mi-perfil.md) |
| Barra del estudiante | [Cerrar sesión](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-582) | Abrir vista | [01 · Inicio](01-inicio.md) |
| Acciones | [Botón / Ir a mi panel](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2716) | Abrir vista | [22 · Panel del estudiante · Matriculado](22-panel-estudiante-matriculado.md) |
| Acciones | [Botón / Volver al inicio](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2722) | Abrir vista | [01 · Inicio](01-inicio.md) |
| Acciones | [Botón / Pagar matrícula · S/ 50.00](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=31-1248) | Abrir vista | [25 · Pago · Método de pago](25-pago-metodos.md) |
| Próximos pasos | [Paga tu matrícula](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2732) | Abrir vista | [25 · Pago · Método de pago](25-pago-metodos.md) |

Vistas del prototipo que enlazan a esta pantalla

[09 · Matrícula · Paso 3 · Confirmación](09-matricula-confirmacion.md), [22 · Panel del estudiante · Matriculado](22-panel-estudiante-matriculado.md).

## Captura completa

![10 · Constancia de matrícula](../capturas/pantallas/10-constancia-matricula.png)
