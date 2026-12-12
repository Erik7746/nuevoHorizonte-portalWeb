# 12 · Admin · Dashboard

Consultar los indicadores principales del periodo y acceder a los listados operativos.

[Módulo Administración](../modulos/05-administracion.md) · [Abrir en Figma](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-15) · [Captura completa](../capturas/pantallas/12-admin-dashboard.png) · [Capas en ZIP](../capturas/capas/12-admin-dashboard.zip)

## Comportamiento del portal

- El resumen de `/gestion` se adapta al rol de la sesión. Administrador puede consultar todas las sedes. Personal administrativo y Coordinador académico consultan solo sus sedes asignadas y ven las métricas pertinentes a su función.
- Los filtros del periodo y la sede recalculan los indicadores con la respuesta de la API. El panel muestra la última actualización de estudiantes, reservas y confirmaciones, capacidad ocupada, vacantes y grupos próximos a llenarse.
- Las tablas y accesos rápidos conservan los filtros. El recuento de reservas identifica su estado y la capacidad usa reservas vigentes y confirmadas. Las transacciones de pago se muestran aparte de los indicadores académicos.

## Diseño del prototipo

- Los indicadores muestran estudiantes registrados, matrículas confirmadas, cupos disponibles y grupos con ocupación de al menos 90 %.
- Incluye gráficos de ocupación por ciclo y matrículas por turno. La tabla de últimas matrículas muestra código, estudiante, ciclo, grupo, fecha y estado.
- «Ver horarios» abre Horarios y vacantes. «Registrar matrícula» y «Ver todas» abren el listado de Matrículas.

### Detalle de diseño — Ocupación por ciclo

![Ocupación por ciclo](../capturas/detalles/12-admin-dashboard.png)

## Capas principales

La lista respeta la jerarquía directa del marco en Figma. El ZIP contiene un índice con sus capas anidadas, la relación con el nodo padre y la imagen de cada capa.

| Capa | Tipo | Capas directas internas |
| --- | --- | --- |
| [Menú lateral](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-646) | Marco | 13 |
| [Barra superior](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2967) | Marco | 6 |
| [Dashboard](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2983) | Texto | 0 |
| [Resumen del periodo académico 2027 · Act](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2984) | Texto | 0 |
| [Grupo](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2985) | Marco | 3 |
| [Botón / Registrar matrícula](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2994) | Marco | 2 |
| [KPI / Estudiantes registrados](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-3000) | Marco | 4 |
| [KPI / Matrículas confirmadas](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-3010) | Marco | 4 |
| [KPI / Vacantes disponibles](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-3019) | Marco | 4 |
| [KPI / Grupos casi llenos (≥ 90%)](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-3029) | Marco | 4 |
| [Ocupación por ciclo](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-3038) | Marco | 18 |
| [Matrículas por turno](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-3059) | Marco | 16 |
| [Últimas matrículas](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-3076) | Texto | 0 |
| [Ver todas](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-3077) | Texto | 0 |
| [Tabla últimas matrículas](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-3079) | Marco | 43 |

## Interacciones del prototipo en Figma

La tabla conserva las interacciones de Figma como referencia histórica. El apartado «Comportamiento del portal» define la navegación y las reglas que se implementarán.

| Sección | Control | Acción | Destino |
| --- | --- | --- | --- |
| Menú lateral | [Logo Nuevo Horizonte](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-647) | Abrir vista | [01 · Inicio](01-inicio.md) |
| Menú lateral | [Menú / Estudiantes](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-664) | Abrir vista | [13 · Admin · Estudiantes](13-admin-estudiantes.md) |
| Menú lateral | [Menú / Ciclos y cursos](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-672) | Abrir vista | [14 · Admin · Ciclos y cursos](14-admin-ciclos-cursos.md) |
| Menú lateral | [Menú / Horarios y vacantes](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-678) | Abrir vista | [16 · Admin · Horarios y vacantes](16-admin-horarios-vacantes.md) |
| Menú lateral | [Menú / Matrículas](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-684) | Abrir vista | [17 · Admin · Matrículas](17-admin-matriculas.md) |
| Menú lateral | [Menú / Sedes y aulas](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-692) | Abrir vista | [23 · Admin · Sedes y aulas](23-admin-sedes-aulas.md) |
| Menú lateral | [Menú / Informes y reportes](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-707) | Abrir vista | [24 · Admin · Informes y reportes](24-admin-informes-reportes.md) |
| Menú lateral | [Ver sitio público](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-717) | Abrir vista | [01 · Inicio](01-inicio.md) |
| Botón / Registrar matrícula | [Botón / Registrar matrícula](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2994) | Abrir vista | [17 · Admin · Matrículas](17-admin-matriculas.md) |
| Ocupación por ciclo | [Ver horarios](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-3041) | Abrir vista | [16 · Admin · Horarios y vacantes](16-admin-horarios-vacantes.md) |
| Ver todas | [Ver todas](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-3077) | Abrir vista | [17 · Admin · Matrículas](17-admin-matriculas.md) |

## Captura completa

![12 · Admin · Dashboard](../capturas/pantallas/12-admin-dashboard.png)
