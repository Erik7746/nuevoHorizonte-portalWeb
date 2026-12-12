# 02 · Oferta académica

Consultar ciclos y comparar disponibilidad, precio y turnos antes de abrir un detalle.

[Módulo Sitio público y admisión](../modulos/01-sitio-publico.md) · [Abrir en Figma](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-4) · [Captura completa](../capturas/pantallas/02-oferta-academica.png) · [Capas en ZIP](../capturas/capas/02-oferta-academica.zip)

## Comportamiento del portal

- El visitante busca por nombre de ciclo y combina periodo, sede, área, turno, duración, universidad de destino y disponibilidad. El orden por defecto es la fecha de inicio ascendente. Las selecciones se conservan al volver de un detalle y «Limpiar filtros» restablece el catálogo.
- Cada resultado muestra modalidad, fechas, sedes, costo de matrícula y, cuando corresponda, mensualidad. La tabla rotula por separado «Capacidad» y «Vacantes». La API publica la disponibilidad calculada de los grupos abiertos y excluye datos personales.
- Un filtro sin coincidencias mantiene visibles las selecciones y ofrece limpiarlas. Las tarjetas de ciclos publicados con matrícula cerrada conservan «Ver detalle» y ofrecen Contacto como canal de interés.

## Diseño del prototipo

- Incluye búsqueda, orden por fecha de inicio y filtros por área, turno, duración y vacantes. También aparecen controles de sede y universidad de destino.
- Cada resultado muestra nombre, disponibilidad, características, precio y acciones. En Repaso Admisión, «Próximamente» y «Notificarme» sustituyen la matrícula inmediata.
- La tabla cruza ciclo, grupo, turno, horario, aula y una fracción rotulada como vacantes. Los CTA de matrícula activos del listado abren Iniciar sesión.

### Detalle de diseño — Filtros

![Filtros](../capturas/detalles/02-oferta-academica.png)

## Capas principales

La lista respeta la jerarquía directa del marco en Figma. El ZIP contiene un índice con sus capas anidadas, la relación con el nodo padre y la imagen de cada capa.

| Capa | Tipo | Capas directas internas |
| --- | --- | --- |
| [Encabezado de página](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-674) | Marco | 5 |
| [Filtros](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-691) | Marco | 33 |
| [4 ciclos encontrados](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-742) | Texto | 0 |
| [Grupo](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-743) | Marco | 3 |
| [Resultado / Ciclo Anual 2027](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-748) | Marco | 14 |
| [Resultado / Ciclo Semestral 2027-I](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-797) | Marco | 14 |
| [Resultado / Ciclo Intensivo Verano](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-844) | Marco | 14 |
| [Resultado / Ciclo Repaso Admisión](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-892) | Marco | 12 |
| [Horarios y vacantes por grupo](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-936) | Texto | 0 |
| [Actualizado hoy, 08:45 a. m. · Las vacan](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-937) | Texto | 0 |
| [Tabla horarios](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-938) | Marco | 43 |
| [Footer](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-104) | Marco | 23 |
| [Universidad de destino](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-3315) | Marco | 5 |
| [Filtro / Sede](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-3328) | Marco | 3 |
| [Navbar](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-158) | Marco | 12 |

## Interacciones del prototipo en Figma

La tabla conserva las interacciones de Figma como referencia histórica. El apartado «Comportamiento del portal» define la navegación y las reglas que se implementarán.

| Sección | Control | Acción | Destino |
| --- | --- | --- | --- |
| Encabezado de página | [Inicio](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-677) | Abrir vista | [01 · Inicio](01-inicio.md) |
| Resultado / Ciclo Anual 2027 | [Botón / Ver detalle](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-791) | Abrir vista | [03 · Detalle del ciclo](03-detalle-ciclo.md) |
| Resultado / Ciclo Anual 2027 | [Botón / Matricularme](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-794) | Abrir vista | [05 · Iniciar sesión](05-iniciar-sesion.md) |
| Resultado / Ciclo Semestral 2027-I | [Botón / Ver detalle](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-838) | Abrir vista | [03 · Detalle del ciclo](03-detalle-ciclo.md) |
| Resultado / Ciclo Semestral 2027-I | [Botón / Matricularme](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-841) | Abrir vista | [05 · Iniciar sesión](05-iniciar-sesion.md) |
| Resultado / Ciclo Intensivo Verano | [Botón / Ver detalle](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-886) | Abrir vista | [03 · Detalle del ciclo](03-detalle-ciclo.md) |
| Resultado / Ciclo Intensivo Verano | [Botón / Matricularme](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-889) | Abrir vista | [05 · Iniciar sesión](05-iniciar-sesion.md) |
| Resultado / Ciclo Repaso Admisión | [Botón / Ver detalle](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-931) | Abrir vista | [03 · Detalle del ciclo](03-detalle-ciclo.md) |
| Footer | [Sedes](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-116) | Abrir vista | [18 · Sedes](18-sedes.md) |
| Footer | [Concurso de becas](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-118) | Abrir vista | [19 · Concurso de becas(Proximamente)](19-concurso-becas.md) |
| Footer | [Clases compartidas](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-120) | Abrir vista | [20 · Clases compartidas](20-clases-compartidas.md) |
| Footer | [Matrícula en línea](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-123) | Abrir vista | [04 · Registro de estudiante](04-registro-estudiante.md) |
| Footer | [Intranet](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-125) | Abrir vista | [05 · Iniciar sesión](05-iniciar-sesion.md) |
| Footer | [Contacto e informes](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-127) | Abrir vista | [21 · Contacto e informes](21-contacto-informes.md) |
| Footer | [Grupo](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-152) | Abrir vista | [21 · Contacto e informes](21-contacto-informes.md) |
| Navbar | [Logo Nuevo Horizonte](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-160) | Abrir vista | [01 · Inicio](01-inicio.md) |
| Navbar | [Inicio](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-169) | Abrir vista | [01 · Inicio](01-inicio.md) |
| Navbar | [Sedes](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-173) | Abrir vista | [18 · Sedes](18-sedes.md) |
| Navbar | [Becas](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-175) | Abrir vista | [19 · Concurso de becas(Proximamente)](19-concurso-becas.md) |
| Navbar | [Clases](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-179) | Abrir vista | [20 · Clases compartidas](20-clases-compartidas.md) |
| Navbar | [Contacto](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-181) | Abrir vista | [21 · Contacto e informes](21-contacto-informes.md) |
| Navbar | [Botón / Matricúlate](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-183) | Abrir vista | [04 · Registro de estudiante](04-registro-estudiante.md) |
| Navbar | [Botón / Intranet](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-188) | Abrir vista | [05 · Iniciar sesión](05-iniciar-sesion.md) |

Vistas del prototipo que enlazan a esta pantalla

[01 · Inicio](01-inicio.md), [03 · Detalle del ciclo](03-detalle-ciclo.md), [06 · Panel del estudiante](06-panel-estudiante.md), [18 · Sedes](18-sedes.md).

## Captura completa

![02 · Oferta académica](../capturas/pantallas/02-oferta-academica.png)
