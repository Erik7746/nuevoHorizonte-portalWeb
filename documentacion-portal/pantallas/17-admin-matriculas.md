# 17 · Admin · Matrículas

Operar el listado de matrículas de un periodo y revisar su estado.

[Módulo Administración](../modulos/05-administracion.md) · [Abrir en Figma](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-20) · [Captura completa](../capturas/pantallas/17-admin-matriculas.png) · [Capas en ZIP](../capturas/capas/17-admin-matriculas.zip)

## Comportamiento del portal

- El listado busca por código, estudiante o DNI y permite filtrar periodo, ciclo, grupo, sede y estado de matrícula. Cada fila separa estado de la matrícula y obligación de pago.
- «Registrar matrícula» permite al personal autorizado buscar o crear al estudiante y aplicar las mismas reglas de perfil, periodo, cupo y confirmación que usa el portal. El traslado se tramita en la sede de origen. Si cruza sedes o las clases ya iniciaron, requiere primero autorización de Administrador. Coordinación de destino aprueba y Personal administrativo de origen ejecuta tras validar el nuevo cupo. Administrador decide las anulaciones de matrículas confirmadas. Las acciones registran su motivo.
- El detalle muestra plazos, pagos, historial y documentos habilitados. La exportación de resultados respeta alcance, filtros y datos permitidos. Cuando exista un pago registrado, el flujo de anulación remite al procedimiento financiero del [módulo de pagos](../modulos/04-pagos.md).

## Diseño del prototipo

- Se puede buscar por código, estudiante o DNI. Aparecen filtros por ciclo y fecha, grupo de estados y paginación.
- Las filas muestran código, estudiante, ciclo y grupo, fecha, estado y acciones. El ejemplo incluye confirmadas, pendientes y anuladas.
- Registrar y exportar son acciones visibles. Los iconos por fila sugieren detalle, documento y anulación según el estado.

### Detalle de diseño — Tabla matrículas

![Tabla matrículas](../capturas/detalles/17-admin-matriculas.png)

## Capas principales

La lista respeta la jerarquía directa del marco en Figma. El ZIP contiene un índice con sus capas anidadas, la relación con el nodo padre y la imagen de cada capa.

| Capa | Tipo | Capas directas internas |
| --- | --- | --- |
| [Menú lateral](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-1067) | Marco | 13 |
| [Barra superior](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-4398) | Marco | 6 |
| [Matrículas](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-4414) | Texto | 0 |
| [Periodo 2027 · 182 confirmadas · 9 pendi](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-4415) | Texto | 0 |
| [Botón / Registrar matrícula](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-4416) | Marco | 2 |
| [Botón / Exportar](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-4421) | Marco | 2 |
| [Estados](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-4427) | Marco | 4 |
| [Buscar](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-4444) | Marco | 2 |
| [Filtro / Ciclo](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-4449) | Marco | 3 |
| [Filtro / Fecha](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-4454) | Marco | 3 |
| [Tabla matrículas](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-4459) | Marco | 89 |
| [Mostrando 1–7 de 194 matrículas](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-4639) | Texto | 0 |
| [Página chevron-right](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-4640) | Marco | 1 |
| [Página 4](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-4643) | Marco | 1 |
| [Página 3](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-4645) | Marco | 1 |
| [Página 2](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-4647) | Marco | 1 |
| [Página 1](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-4649) | Marco | 1 |

## Interacciones del prototipo en Figma

La tabla conserva las interacciones de Figma como referencia histórica. El apartado «Comportamiento del portal» define la navegación y las reglas que se implementarán.

| Sección | Control | Acción | Destino |
| --- | --- | --- | --- |
| Menú lateral | [Logo Nuevo Horizonte](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-1068) | Abrir vista | [01 · Inicio](01-inicio.md) |
| Menú lateral | [Menú / Dashboard](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-1077) | Abrir vista | [12 · Admin · Dashboard](12-admin-dashboard.md) |
| Menú lateral | [Menú / Estudiantes](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-1085) | Abrir vista | [13 · Admin · Estudiantes](13-admin-estudiantes.md) |
| Menú lateral | [Menú / Ciclos y cursos](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-1093) | Abrir vista | [14 · Admin · Ciclos y cursos](14-admin-ciclos-cursos.md) |
| Menú lateral | [Menú / Horarios y vacantes](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-1099) | Abrir vista | [16 · Admin · Horarios y vacantes](16-admin-horarios-vacantes.md) |
| Menú lateral | [Menú / Sedes y aulas](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-1113) | Abrir vista | [23 · Admin · Sedes y aulas](23-admin-sedes-aulas.md) |
| Menú lateral | [Menú / Informes y reportes](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-1128) | Abrir vista | [24 · Admin · Informes y reportes](24-admin-informes-reportes.md) |
| Menú lateral | [Ver sitio público](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-1138) | Abrir vista | [01 · Inicio](01-inicio.md) |

Vistas del prototipo que enlazan a esta pantalla

[12 · Admin · Dashboard](12-admin-dashboard.md).

## Captura completa

![17 · Admin · Matrículas](../capturas/pantallas/17-admin-matriculas.png)
