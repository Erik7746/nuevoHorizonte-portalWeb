# 23 · Admin · Sedes y aulas

Gestionar las sedes y sus aulas, y relacionar el aforo con el cupo de los grupos.

[Módulo Administración](../modulos/05-administracion.md) · [Abrir en Figma](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-7) · [Captura completa](../capturas/pantallas/23-admin-sedes-aulas.png) · [Capas en ZIP](../capturas/capas/23-admin-sedes-aulas.zip)

## Comportamiento del portal

- El listado muestra sedes, aulas, aforo, estado y grupos asociados. Administrador administra la configuración global de sedes. Coordinador académico organiza aulas y asignaciones de sus sedes según la matriz de permisos.
- Se configura el aforo como entero positivo. Una reducción exige cumplir el cupo de los grupos vigentes y una reasignación comprueba cruces de horario. Un aula disponible puede atender distintos grupos si sus bloques son compatibles.
- Inactivar un aula impide nuevas asignaciones. Los grupos afectados se reubican antes de cerrar su uso y el historial conserva la asignación original.

## Diseño del prototipo

- Las tarjetas muestran nombre, dirección, cantidad de aulas y ocupación o apertura. La tabla detalla aula, piso, aforo, equipamiento, grupo, ocupación y estado.
- Se representan aulas en uso, llenas y libres. «Nueva aula», «Nueva sede» y las acciones de fila se muestran en la interfaz.

### Detalle de diseño — Tabla aulas

![Tabla aulas](../capturas/detalles/23-admin-sedes-aulas.png)

## Capas principales

La lista respeta la jerarquía directa del marco en Figma. El ZIP contiene un índice con sus capas anidadas, la relación con el nodo padre y la imagen de cada capa.

| Capa | Tipo | Capas directas internas |
| --- | --- | --- |
| [Menú lateral](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-2527) | Marco | 13 |
| [Barra superior](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-2611) | Marco | 6 |
| [Sedes y aulas](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-2627) | Texto | 0 |
| [La capacidad de cada aula define el máxi](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-2628) | Texto | 0 |
| [Botón / Nueva aula](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-2629) | Marco | 2 |
| [Botón / Nueva sede](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-2634) | Marco | 2 |
| [Sede / Sede Central](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-2648) | Marco | 8 |
| [Sede / Sede Juliaca](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-2670) | Marco | 7 |
| [Sede / Sede Bellavista](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-2691) | Marco | 7 |
| [Aviso capacidad](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-2712) | Marco | 2 |
| [Tabla aulas](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-2718) | Marco | 110 |

## Interacciones del prototipo en Figma

La tabla conserva las interacciones de Figma como referencia histórica. El apartado «Comportamiento del portal» define la navegación y las reglas que se implementarán.

| Sección | Control | Acción | Destino |
| --- | --- | --- | --- |
| Menú lateral | [Logo Nuevo Horizonte](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-2528) | Abrir vista | [01 · Inicio](01-inicio.md) |
| Menú lateral | [Menú / Dashboard](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-2537) | Abrir vista | [12 · Admin · Dashboard](12-admin-dashboard.md) |
| Menú lateral | [Menú / Estudiantes](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-2545) | Abrir vista | [13 · Admin · Estudiantes](13-admin-estudiantes.md) |
| Menú lateral | [Menú / Ciclos y cursos](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-2553) | Abrir vista | [14 · Admin · Ciclos y cursos](14-admin-ciclos-cursos.md) |
| Menú lateral | [Menú / Horarios y vacantes](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-2559) | Abrir vista | [16 · Admin · Horarios y vacantes](16-admin-horarios-vacantes.md) |
| Menú lateral | [Menú / Matrículas](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-2565) | Abrir vista | [17 · Admin · Matrículas](17-admin-matriculas.md) |
| Menú lateral | [Menú / Informes y reportes](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-2588) | Abrir vista | [24 · Admin · Informes y reportes](24-admin-informes-reportes.md) |
| Menú lateral | [Ver sitio público](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-2598) | Abrir vista | [01 · Inicio](01-inicio.md) |

## Captura completa

![23 · Admin · Sedes y aulas](../capturas/pantallas/23-admin-sedes-aulas.png)
