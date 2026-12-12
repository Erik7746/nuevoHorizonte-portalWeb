# 16 · Admin · Horarios y vacantes

Consultar la capacidad y la ocupación de cada grupo y detectar grupos agotados.

[Módulo Administración](../modulos/05-administracion.md) · [Abrir en Figma](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-19) · [Captura completa](../capturas/pantallas/16-admin-horarios-vacantes.png) · [Capas en ZIP](../capturas/capas/16-admin-horarios-vacantes.zip)

## Comportamiento del portal

- El filtro combina ciclo, sede y turno. Cada fila muestra grupo, ventana de inscripción, días, bloques, aula, docente, capacidad, reservas vigentes, confirmaciones y vacantes.
- Al crear o modificar un grupo, la coordinación asigna aula y docentes y programa el horario. El servidor comprueba disponibilidad de ambos recursos y exige que el cupo del grupo sea compatible con el aforo. Un grupo lleno deja de aceptar reservas.
- Para actualizar un horario con alumnos, se conservan las matrículas y se notifica el cambio. Una reasignación hace las mismas comprobaciones de sede, aforo, cupo y traslapes.

## Diseño del prototipo

- Presenta indicadores de capacidad ofertada, matriculados, vacantes disponibles y grupos sin vacantes. La alerta destaca un grupo al máximo de su capacidad.
- Filtros por ciclo, turno y sede acotan la tabla. Cada fila muestra grupo, turno, horario, aula, coordinador, ocupación y acciones.
- «Nuevo grupo», editar y consultar son controles visibles.

### Detalle de diseño — Tabla grupos

![Tabla grupos](../capturas/detalles/16-admin-horarios-vacantes.png)

## Capas principales

La lista respeta la jerarquía directa del marco en Figma. El ZIP contiene un índice con sus capas anidadas, la relación con el nodo padre y la imagen de cada capa.

| Capa | Tipo | Capas directas internas |
| --- | --- | --- |
| [Menú lateral](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-983) | Marco | 13 |
| [Barra superior](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-4122) | Marco | 6 |
| [Horarios y vacantes](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-4138) | Texto | 0 |
| [Controla la capacidad de cada grupo y ev](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-4139) | Texto | 0 |
| [Botón / Nuevo grupo](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-4140) | Marco | 2 |
| [KPI / Capacidad ofertada](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-4145) | Marco | 4 |
| [KPI / Matriculados](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-4155) | Marco | 4 |
| [KPI / Vacantes disponibles](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-4165) | Marco | 4 |
| [KPI / Grupos sin vacantes](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-4174) | Marco | 4 |
| [Filtro / Ciclo](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-4182) | Marco | 3 |
| [Filtro / Turno](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-4187) | Marco | 3 |
| [Filtro / Sede](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-4192) | Marco | 3 |
| [Alerta capacidad](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-4197) | Marco | 2 |
| [Tabla grupos](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-4203) | Marco | 92 |

## Interacciones del prototipo en Figma

La tabla conserva las interacciones de Figma como referencia histórica. El apartado «Comportamiento del portal» define la navegación y las reglas que se implementarán.

| Sección | Control | Acción | Destino |
| --- | --- | --- | --- |
| Menú lateral | [Logo Nuevo Horizonte](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-984) | Abrir vista | [01 · Inicio](01-inicio.md) |
| Menú lateral | [Menú / Dashboard](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-993) | Abrir vista | [12 · Admin · Dashboard](12-admin-dashboard.md) |
| Menú lateral | [Menú / Estudiantes](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-1001) | Abrir vista | [13 · Admin · Estudiantes](13-admin-estudiantes.md) |
| Menú lateral | [Menú / Ciclos y cursos](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-1009) | Abrir vista | [14 · Admin · Ciclos y cursos](14-admin-ciclos-cursos.md) |
| Menú lateral | [Menú / Matrículas](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-1021) | Abrir vista | [17 · Admin · Matrículas](17-admin-matriculas.md) |
| Menú lateral | [Menú / Sedes y aulas](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-1029) | Abrir vista | [23 · Admin · Sedes y aulas](23-admin-sedes-aulas.md) |
| Menú lateral | [Menú / Informes y reportes](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-1044) | Abrir vista | [24 · Admin · Informes y reportes](24-admin-informes-reportes.md) |
| Menú lateral | [Ver sitio público](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-1054) | Abrir vista | [01 · Inicio](01-inicio.md) |

Vistas del prototipo que enlazan a esta pantalla

[12 · Admin · Dashboard](12-admin-dashboard.md).

## Captura completa

![16 · Admin · Horarios y vacantes](../capturas/pantallas/16-admin-horarios-vacantes.png)
