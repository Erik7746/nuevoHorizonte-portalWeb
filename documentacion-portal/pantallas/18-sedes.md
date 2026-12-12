# 18 · Sedes

Informar ubicaciones, horarios de atención, capacidad referencial y recursos de cada sede.

[Módulo Sitio público y admisión](../modulos/01-sitio-publico.md) · [Abrir en Figma](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-2) · [Captura completa](../capturas/pantallas/18-sedes.png) · [Capas en ZIP](../capturas/capas/18-sedes.zip)

## Comportamiento del portal

- Se publican las sedes activas con dirección, horario de atención, teléfono, datos para llegar y oferta académica. Cada enlace de oferta aplica el filtro de la sede seleccionada en `/ciclos`.
- «Cómo llegar» abre el enlace de mapa oficial de la sede. La ruta usa los datos configurados en administración. Si la sede tiene un recorrido 360° oficial configurado, aparece el enlace para abrirlo.

## Diseño del prototipo

- Presenta tarjetas para Central, Juliaca y Bellavista con etiquetas, dirección, atención, aulas y enlaces para llegar o ver ciclos.
- El mapa marca las ubicaciones y muestra controles de zoom. El bloque de recorrido 360° tiene una vista previa y un botón para iniciarlo.
- Los tres botones «Ver ciclos» abren la misma página de Oferta.

### Detalle de diseño — Mapa de sedes

![Mapa de sedes](../capturas/detalles/18-sedes.png)

## Capas principales

La lista respeta la jerarquía directa del marco en Figma. El ZIP contiene un índice con sus capas anidadas, la relación con el nodo padre y la imagen de cada capa.

| Capa | Tipo | Capas directas internas |
| --- | --- | --- |
| [Encabezado de página](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-1152) | Marco | 4 |
| [Sede / Sede Central](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-1162) | Marco | 11 |
| [Sede / Sede Juliaca](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-1199) | Marco | 11 |
| [Sede / Sede Bellavista](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-1234) | Marco | 11 |
| [Mapa de sedes](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-1269) | Marco | 26 |
| [Tour virtual 360](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-1309) | Marco | 7 |
| [Footer](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-1333) | Marco | 24 |
| [Navbar](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-1387) | Marco | 12 |

## Interacciones del prototipo en Figma

La tabla conserva las interacciones de Figma como referencia histórica. El apartado «Comportamiento del portal» define la navegación y las reglas que se implementarán.

| Sección | Control | Acción | Destino |
| --- | --- | --- | --- |
| Encabezado de página | [Inicio](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-1155) | Abrir vista | [01 · Inicio](01-inicio.md) |
| Sede / Sede Central | [Botón / Ver ciclos](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-1196) | Abrir vista | [02 · Oferta académica](02-oferta-academica.md) |
| Sede / Sede Juliaca | [Botón / Ver ciclos](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-1231) | Abrir vista | [02 · Oferta académica](02-oferta-academica.md) |
| Sede / Sede Bellavista | [Botón / Ver ciclos](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-1266) | Abrir vista | [02 · Oferta académica](02-oferta-academica.md) |
| Footer | [Ciclos](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-1344) | Abrir vista | [02 · Oferta académica](02-oferta-academica.md) |
| Footer | [Concurso de becas](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-1347) | Abrir vista | [19 · Concurso de becas(Proximamente)](19-concurso-becas.md) |
| Footer | [Clases compartidas](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-1349) | Abrir vista | [20 · Clases compartidas](20-clases-compartidas.md) |
| Footer | [Matrícula en línea](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-1352) | Abrir vista | [04 · Registro de estudiante](04-registro-estudiante.md) |
| Footer | [Intranet](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-1354) | Abrir vista | [05 · Iniciar sesión](05-iniciar-sesion.md) |
| Footer | [Contacto e informes](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-1356) | Abrir vista | [21 · Contacto e informes](21-contacto-informes.md) |
| Footer | [Grupo](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-1381) | Abrir vista | [21 · Contacto e informes](21-contacto-informes.md) |
| Navbar | [Logo Nuevo Horizonte](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-1389) | Abrir vista | [01 · Inicio](01-inicio.md) |
| Navbar | [Inicio](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-1398) | Abrir vista | [01 · Inicio](01-inicio.md) |
| Navbar | [Ciclos](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-1400) | Abrir vista | [02 · Oferta académica](02-oferta-academica.md) |
| Navbar | [Becas](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-1404) | Abrir vista | [19 · Concurso de becas(Proximamente)](19-concurso-becas.md) |
| Navbar | [Clases](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-1408) | Abrir vista | [20 · Clases compartidas](20-clases-compartidas.md) |
| Navbar | [Contacto](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-1410) | Abrir vista | [21 · Contacto e informes](21-contacto-informes.md) |
| Navbar | [Botón / Matricúlate](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-1412) | Abrir vista | [04 · Registro de estudiante](04-registro-estudiante.md) |
| Navbar | [Botón / Intranet](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-1417) | Abrir vista | [05 · Iniciar sesión](05-iniciar-sesion.md) |

Vistas del prototipo que enlazan a esta pantalla

[01 · Inicio](01-inicio.md).

## Captura completa

![18 · Sedes](../capturas/pantallas/18-sedes.png)
