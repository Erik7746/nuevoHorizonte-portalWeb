# 13 · Admin · Estudiantes

Buscar, segmentar y consultar los registros de estudiantes.

[Módulo Administración](../modulos/05-administracion.md) · [Abrir en Figma](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-16) · [Captura completa](../capturas/pantallas/13-admin-estudiantes.png) · [Capas en ZIP](../capturas/capas/13-admin-estudiantes.zip)

## Comportamiento del portal

- La consulta usa búsqueda paginada por nombre, DNI o correo y filtros por periodo, ciclo y estado. Abrir una fila permite consultar el perfil, las matrículas y su historial según el alcance del usuario.
- El listado limita los datos de identidad y contacto a los roles con autorización. Los listados de coordinación y docencia muestran los datos académicos estrictamente necesarios.
- Personal administrativo puede registrar estudiantes y corregir datos dentro de su alcance. La exportación respeta los filtros y permisos de la consulta y queda auditada.

## Diseño del prototipo

- Los controles incluyen búsqueda por nombre, DNI o correo y filtros por ciclo, estado y área.
- El listado muestra datos de contacto, ciclo, estado de matrícula y fecha de registro. El prototipo representa estados matriculado, pendiente, sin matrícula y anulado.
- Hay paginación, acciones de consultar o editar y botones para registrar y exportar.

### Detalle de diseño — Tabla estudiantes

![Tabla estudiantes](../capturas/detalles/13-admin-estudiantes.png)

## Capas principales

La lista respeta la jerarquía directa del marco en Figma. El ZIP contiene un índice con sus capas anidadas, la relación con el nodo padre y la imagen de cada capa.

| Capa | Tipo | Capas directas internas |
| --- | --- | --- |
| [Menú lateral](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-730) | Marco | 13 |
| [Barra superior](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-3194) | Marco | 6 |
| [Estudiantes](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-3210) | Texto | 0 |
| [246 estudiantes registrados · 182 con ma](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-3211) | Texto | 0 |
| [Botón / Registrar estudiante](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-3212) | Marco | 2 |
| [Botón / Exportar](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-3217) | Marco | 2 |
| [Buscar](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-3223) | Marco | 2 |
| [Filtro / Ciclo](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-3228) | Marco | 3 |
| [Filtro / Estado](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-3233) | Marco | 3 |
| [Filtro / Área](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-3238) | Marco | 3 |
| [Tabla estudiantes](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-3243) | Marco | 96 |
| [Mostrando 1–8 de 246 estudiantes](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-3405) | Texto | 0 |
| [Página chevron-right](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-3406) | Marco | 1 |
| [Página 4](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-3409) | Marco | 1 |
| [Página 3](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-3411) | Marco | 1 |
| [Página 2](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-3413) | Marco | 1 |
| [Página 1](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-3415) | Marco | 1 |

## Interacciones del prototipo en Figma

La tabla conserva las interacciones de Figma como referencia histórica. El apartado «Comportamiento del portal» define la navegación y las reglas que se implementarán.

| Sección | Control | Acción | Destino |
| --- | --- | --- | --- |
| Menú lateral | [Logo Nuevo Horizonte](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-731) | Abrir vista | [01 · Inicio](01-inicio.md) |
| Menú lateral | [Menú / Dashboard](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-740) | Abrir vista | [12 · Admin · Dashboard](12-admin-dashboard.md) |
| Menú lateral | [Menú / Ciclos y cursos](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-756) | Abrir vista | [14 · Admin · Ciclos y cursos](14-admin-ciclos-cursos.md) |
| Menú lateral | [Menú / Horarios y vacantes](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-762) | Abrir vista | [16 · Admin · Horarios y vacantes](16-admin-horarios-vacantes.md) |
| Menú lateral | [Menú / Matrículas](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-768) | Abrir vista | [17 · Admin · Matrículas](17-admin-matriculas.md) |
| Menú lateral | [Menú / Sedes y aulas](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-776) | Abrir vista | [23 · Admin · Sedes y aulas](23-admin-sedes-aulas.md) |
| Menú lateral | [Menú / Informes y reportes](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-791) | Abrir vista | [24 · Admin · Informes y reportes](24-admin-informes-reportes.md) |
| Menú lateral | [Ver sitio público](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-801) | Abrir vista | [01 · Inicio](01-inicio.md) |

## Captura completa

![13 · Admin · Estudiantes](../capturas/pantallas/13-admin-estudiantes.png)
