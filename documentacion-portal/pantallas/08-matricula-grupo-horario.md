# 08 · Matrícula · Paso 2 · Grupo y horario

Asignar un grupo compatible y consultar el horario antes de confirmar.

[Módulo Matrícula en línea](../modulos/03-matricula.md) · [Abrir en Figma](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-10) · [Captura completa](../capturas/pantallas/08-matricula-grupo-horario.png) · [Capas en ZIP](../capturas/capas/08-matricula-grupo-horario.zip)

## Comportamiento del portal

- Cada opción identifica sede, grupo, turno, horario, aula, capacidad y vacantes. Elegir un grupo carga el calendario semanal y el resumen, incluidas las fechas y la zona horaria de la academia.
- Los grupos agotados, cerrados o incompatibles se muestran con el motivo y su acción de selección deshabilitada. La disponibilidad se vuelve a consultar al abrir el paso y antes de continuar.
- La selección conserva un borrador sin cupo. Si el grupo cambió o se agotó, el selector conserva el ciclo y permite elegir un grupo válido. El servidor comprueba el cupo al confirmar.

## Diseño del prototipo

- Los grupos A, B y C representan mañana, tarde y noche, con distinta disponibilidad. El grupo agotado se distingue visualmente.
- El horario del grupo A muestra días y bloques de asignaturas. La validación visible confirma una vacante y el resumen refleja sede, aula y horario seleccionados.
- «Continuar: confirmar» abre el paso 3. «Atrás» vuelve a ciclo y área.

### Detalle de diseño — Horario semanal Grupo A

![Horario semanal Grupo A](../capturas/detalles/08-matricula-grupo-horario.png)

## Capas principales

La lista respeta la jerarquía directa del marco en Figma. El ZIP contiene un índice con sus capas anidadas, la relación con el nodo padre y la imagen de cada capa.

| Capa | Tipo | Capas directas internas |
| --- | --- | --- |
| [Barra del estudiante](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-411) | Marco | 12 |
| [Matrícula en línea](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2134) | Texto | 0 |
| [Ciclo Anual 2027 · Ingenierías — elige e](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2135) | Texto | 0 |
| [Pasos de matrícula](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2136) | Marco | 15 |
| [Selecciona tu grupo](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2157) | Texto | 0 |
| [Grupo](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2158) | Marco | 2 |
| [Opción / Grupo A Mañana](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2163) | Marco | 8 |
| [Opción / Grupo B Tarde](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2181) | Marco | 8 |
| [Opción / Grupo C Noche](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2199) | Marco | 8 |
| [Horario semanal Grupo A](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2221) | Marco | 41 |
| [Validación](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2313) | Marco | 2 |
| [Resumen de matrícula](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2318) | Marco | 21 |

## Interacciones del prototipo en Figma

La tabla conserva las interacciones de Figma como referencia histórica. El apartado «Comportamiento del portal» define la navegación y las reglas que se implementarán.

| Sección | Control | Acción | Destino |
| --- | --- | --- | --- |
| Barra del estudiante | [Logo Nuevo Horizonte](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-413) | Abrir vista | [06 · Panel del estudiante](06-panel-estudiante.md) |
| Barra del estudiante | [Menú / Mi panel](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-422) | Abrir vista | [06 · Panel del estudiante](06-panel-estudiante.md) |
| Barra del estudiante | [Menú / Matrícula](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-428) | Abrir vista | [07 · Matrícula · Paso 1 · Ciclo y área](07-matricula-ciclo-area.md) |
| Barra del estudiante | [Menú / Mi horario](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-435) | Abrir vista | [22 · Panel del estudiante · Matriculado](22-panel-estudiante-matriculado.md) |
| Barra del estudiante | [Menú / Oferta académica](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-443) | Abrir vista | [02 · Oferta académica](02-oferta-academica.md) |
| Barra del estudiante | [Menú / Mi perfil](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-449) | Abrir vista | [11 · Mi perfil](11-mi-perfil.md) |
| Barra del estudiante | [Cerrar sesión](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-464) | Abrir vista | [01 · Inicio](01-inicio.md) |
| Resumen de matrícula | [Botón / Continuar: confirmar](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2343) | Abrir vista | [09 · Matrícula · Paso 3 · Confirmación](09-matricula-confirmacion.md) |
| Resumen de matrícula | [Botón / Atrás](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2349) | Abrir vista | [07 · Matrícula · Paso 1 · Ciclo y área](07-matricula-ciclo-area.md) |

Vistas del prototipo que enlazan a esta pantalla

[07 · Matrícula · Paso 1 · Ciclo y área](07-matricula-ciclo-area.md), [09 · Matrícula · Paso 3 · Confirmación](09-matricula-confirmacion.md).

## Captura completa

![08 · Matrícula · Paso 2 · Grupo y horario](../capturas/pantallas/08-matricula-grupo-horario.png)
