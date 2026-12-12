# 24 · Admin · Informes y reportes

Atender consultas recibidas y generar reportes para operación académica.

[Módulo Administración](../modulos/05-administracion.md) · [Abrir en Figma](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-8) · [Captura completa](../capturas/pantallas/24-admin-informes-reportes.png) · [Capas en ZIP](../capturas/capas/24-admin-informes-reportes.zip)

## Comportamiento del portal

- La bandeja muestra las consultas ingresadas por Contacto y permite filtrar por sede, estado y fechas. Cada detalle registra contacto, canal, interés, mensaje e historial de atención. Las acciones cambian según el rol y la sede.
- Responder por WhatsApp abre el canal autorizado para esa consulta. Una consulta empieza «Nueva», pasa a «En atención» cuando un responsable la toma y queda «Atendida» al registrar el resultado. Se puede reabrir con motivo. La bandeja conserva responsable, fecha y número de consulta.
- Los reportes operativos cubren matrículas por grupo, vacantes por ciclo, pagos y consultas por canal. Las exportaciones aplican los filtros y permisos, incluyen periodo de los datos y se registran en auditoría. El informe de becas queda como referencia del prototipo.

## Diseño del prototipo

- La bandeja muestra consultas y su estado. El detalle incluye identificación, canal, contacto, ciclo, sede, mensaje y acciones para responder por WhatsApp o marcar atendida.
- Los reportes rápidos cubren matriculados por grupo, vacantes por ciclo, postulantes a beca y consultas por canal, con botones PDF y Excel.

### Detalle de diseño — Detalle de consulta

![Detalle de consulta](../capturas/detalles/24-admin-informes-reportes.png)

## Capas principales

La lista respeta la jerarquía directa del marco en Figma. El ZIP contiene un índice con sus capas anidadas, la relación con el nodo padre y la imagen de cada capa.

| Capa | Tipo | Capas directas internas |
| --- | --- | --- |
| [Menú lateral](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-2885) | Marco | 13 |
| [Barra superior](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-2969) | Marco | 6 |
| [Informes y reportes](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-2985) | Texto | 0 |
| [Consultas recibidas desde la web y Whats](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-2986) | Texto | 0 |
| [Pestañas](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-2987) | Marco | 5 |
| [Bandeja de consultas](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-3002) | Marco | 6 |
| [Detalle de consulta](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-3063) | Marco | 17 |
| [Reportes rápidos](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-3096) | Texto | 0 |
| [Reporte / Matriculados por grupo](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-3097) | Marco | 5 |
| [Reporte / Vacantes por ciclo](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-3118) | Marco | 5 |
| [Reporte / Postulantes a beca](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-3139) | Marco | 5 |
| [Reporte / Consultas por canal](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-3158) | Marco | 5 |

## Interacciones del prototipo en Figma

La tabla conserva las interacciones de Figma como referencia histórica. El apartado «Comportamiento del portal» define la navegación y las reglas que se implementarán.

| Sección | Control | Acción | Destino |
| --- | --- | --- | --- |
| Menú lateral | [Logo Nuevo Horizonte](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-2886) | Abrir vista | [01 · Inicio](01-inicio.md) |
| Menú lateral | [Menú / Dashboard](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-2895) | Abrir vista | [12 · Admin · Dashboard](12-admin-dashboard.md) |
| Menú lateral | [Menú / Estudiantes](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-2903) | Abrir vista | [13 · Admin · Estudiantes](13-admin-estudiantes.md) |
| Menú lateral | [Menú / Ciclos y cursos](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-2911) | Abrir vista | [14 · Admin · Ciclos y cursos](14-admin-ciclos-cursos.md) |
| Menú lateral | [Menú / Horarios y vacantes](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-2917) | Abrir vista | [16 · Admin · Horarios y vacantes](16-admin-horarios-vacantes.md) |
| Menú lateral | [Menú / Matrículas](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-2923) | Abrir vista | [17 · Admin · Matrículas](17-admin-matriculas.md) |
| Menú lateral | [Menú / Sedes y aulas](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-2931) | Abrir vista | [23 · Admin · Sedes y aulas](23-admin-sedes-aulas.md) |
| Menú lateral | [Ver sitio público](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-2956) | Abrir vista | [01 · Inicio](01-inicio.md) |

## Captura completa

![24 · Admin · Informes y reportes](../capturas/pantallas/24-admin-informes-reportes.png)
