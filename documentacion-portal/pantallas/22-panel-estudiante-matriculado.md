# 22 · Panel del estudiante · Matriculado

Mostrar horarios y recursos de un estudiante con matrícula registrada.

[Módulo Cuentas, intranet y panel del estudiante](../modulos/02-cuentas-y-panel-estudiante.md) · [Abrir en Figma](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-6) · [Captura completa](../capturas/pantallas/22-panel-estudiante-matriculado.png) · [Capas en ZIP](../capturas/capas/22-panel-estudiante-matriculado.zip)

## Comportamiento del portal

- Se muestra la matrícula CONFIRMADA, con sede, ciclo, aula y grupo. El horario y las clases del día se calculan a partir de los bloques vigentes del grupo. La vista permite descargar el horario y la constancia.
- El panel muestra docentes asignados y comunicados dirigidos al estudiante o a su grupo. Al cambiar de periodo en el historial, cada matrícula conserva sus documentos disponibles.
- Una obligación pendiente, observada o en validación aparece en el panel previo a la confirmación. El estado académico se actualiza al confirmar el pago desde el backend.

## Diseño del prototipo

- El encabezado indica estado matriculado, ciclo, turno y aula. Incluye accesos a constancia y descarga de horario.
- La vista reúne clases de hoy, horario semanal, matrícula, docentes y comunicados. La tarjeta de matrícula muestra estado «Confirmada» y un acceso «Pago pendiente».
- El botón de constancia abre su documento. El aviso de pago abre Métodos y el comunicado de clase abre Clases compartidas.

### Detalle de diseño — Horario semanal

![Horario semanal](../capturas/detalles/22-panel-estudiante-matriculado.png)

## Capas principales

La lista respeta la jerarquía directa del marco en Figma. El ZIP contiene un índice con sus capas anidadas, la relación con el nodo padre y la imagen de cada capa.

| Capa | Tipo | Capas directas internas |
| --- | --- | --- |
| [Barra del estudiante](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-2244) | Marco | 12 |
| [Hola, Diego](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-2302) | Texto | 0 |
| [Grupo](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-2303) | Marco | 2 |
| [Botón / Ver constancia](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-2308) | Marco | 2 |
| [Botón / Descargar horario](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-2315) | Marco | 2 |
| [Clases de hoy](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-2322) | Marco | 17 |
| [Horario semanal](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-2373) | Marco | 43 |
| [Mi matrícula](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-2476) | Marco | 11 |
| [Mis docentes](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-2495) | Marco | 13 |
| [Comunicados](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-2513) | Marco | 11 |

## Interacciones del prototipo en Figma

La tabla conserva las interacciones de Figma como referencia histórica. El apartado «Comportamiento del portal» define la navegación y las reglas que se implementarán.

| Sección | Control | Acción | Destino |
| --- | --- | --- | --- |
| Barra del estudiante | [Logo Nuevo Horizonte](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-2246) | Abrir vista | [06 · Panel del estudiante](06-panel-estudiante.md) |
| Barra del estudiante | [Menú / Mi panel](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-2255) | Abrir vista | [06 · Panel del estudiante](06-panel-estudiante.md) |
| Barra del estudiante | [Menú / Matrícula](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-2261) | Abrir vista | [07 · Matrícula · Paso 1 · Ciclo y área](07-matricula-ciclo-area.md) |
| Barra del estudiante | [Menú / Oferta académica](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-2275) | Abrir vista | [02 · Oferta académica](02-oferta-academica.md) |
| Barra del estudiante | [Menú / Mi perfil](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-2281) | Abrir vista | [11 · Mi perfil](11-mi-perfil.md) |
| Barra del estudiante | [Cerrar sesión](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-2296) | Abrir vista | [01 · Inicio](01-inicio.md) |
| Botón / Ver constancia | [Botón / Ver constancia](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-2308) | Abrir vista | [10 · Constancia de matrícula](10-constancia-matricula.md) |
| Mi matrícula | [Pago pendiente](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-2489) | Abrir vista | [25 · Pago · Método de pago](25-pago-metodos.md) |
| Comunicados | [Clase compartida nueva](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-2524) | Abrir vista | [20 · Clases compartidas](20-clases-compartidas.md) |

Vistas del prototipo que enlazan a esta pantalla

[10 · Constancia de matrícula](10-constancia-matricula.md), [25 · Pago · Método de pago](25-pago-metodos.md), [28 · Pago · PagoEfectivo](28-pago-pagoefectivo.md), [29 · Pago · En caja](29-pago-caja.md), [30 · Pago · Pago exitoso](30-pago-exitoso.md), [31 · Pago · Comprobante en validación](31-pago-comprobante-validacion.md).

## Captura completa

![22 · Panel del estudiante · Matriculado](../capturas/pantallas/22-panel-estudiante-matriculado.png)
