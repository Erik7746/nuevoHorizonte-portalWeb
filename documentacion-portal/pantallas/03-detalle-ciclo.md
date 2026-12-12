# 03 · Detalle del ciclo

Explicar una oferta en detalle y mostrar grupos disponibles y condiciones de matrícula.

[Módulo Sitio público y admisión](../modulos/01-sitio-publico.md) · [Abrir en Figma](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-5) · [Captura completa](../capturas/pantallas/03-detalle-ciclo.png) · [Capas en ZIP](../capturas/capas/03-detalle-ciclo.zip)

## Comportamiento del portal

- El detalle carga el ciclo identificado por `/ciclos/:slug`. «Cursos» enumera las asignaturas y sus horas. «Grupos y horarios» muestra sede, aula, turno, fechas, horario y disponibilidad. «Requisitos» presenta la documentación y las condiciones que se aplican al ciclo.
- El costo diferencia pago de matrícula y mensualidad o precio total según el plan del ciclo. Se ofrece el plan de estudios en PDF cuando se ha publicado el archivo del ciclo.
- «Matricularme» abre Ciclo y área con el ciclo seleccionado. Si la persona llega sin sesión, el acceso o registro conserva el destino. Los estados cerrado, agotado o período de matrícula concluido muestran el motivo y el acceso de contacto.

## Diseño del prototipo

- El ejemplo muestra Anual 2027, fecha de inicio, 40 semanas, 12 cursos y resumen de inversión. La tarjeta separa mensualidad, matrícula única, materiales, modalidad y simulacros.
- Las pestañas visibles son Cursos, Grupos y horarios, y Requisitos. El plan muestra carga semanal por curso. Los grupos muestran turno, horario, aula, ocupación y vacantes.
- «Matricularme en este ciclo» abre Iniciar sesión. «Descargar plan de estudios» aparece en el diseño.

### Detalle de diseño — Resumen de inscripción

![Resumen de inscripción](../capturas/detalles/03-detalle-ciclo.png)

## Capas principales

La lista respeta la jerarquía directa del marco en Figma. El ZIP contiene un índice con sus capas anidadas, la relación con el nodo padre y la imagen de cada capa.

| Capa | Tipo | Capas directas internas |
| --- | --- | --- |
| [Encabezado ciclo](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1061) | Marco | 17 |
| [Resumen de inscripción](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1112) | Marco | 15 |
| [Pestañas](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1144) | Marco | 5 |
| [Plan de estudios](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1150) | Texto | 0 |
| [Curso / Razonamiento Matemático](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1152) | Marco | 3 |
| [Curso / Razonamiento Verbal](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1159) | Marco | 3 |
| [Curso / Aritmética](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1166) | Marco | 3 |
| [Curso / Álgebra](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1175) | Marco | 3 |
| [Curso / Geometría](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1184) | Marco | 3 |
| [Curso / Trigonometría](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1192) | Marco | 3 |
| [Curso / Física](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1200) | Marco | 3 |
| [Curso / Química](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1208) | Marco | 3 |
| [Curso / Biología](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1216) | Marco | 3 |
| [Curso / Lenguaje](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1223) | Marco | 3 |
| [Curso / Historia y Geografía](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1230) | Marco | 3 |
| [Curso / Economía y Cívica](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1237) | Marco | 3 |
| [Grupos y horarios disponibles](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1245) | Texto | 0 |
| [Grupo / Grupo A](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1247) | Marco | 10 |
| [Grupo / Grupo B](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1267) | Marco | 10 |
| [Grupo / Grupo C](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1287) | Marco | 10 |
| [Footer](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-199) | Marco | 24 |
| [Navbar](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-254) | Marco | 12 |

## Interacciones del prototipo en Figma

La tabla conserva las interacciones de Figma como referencia histórica. El apartado «Comportamiento del portal» define la navegación y las reglas que se implementarán.

| Sección | Control | Acción | Destino |
| --- | --- | --- | --- |
| Encabezado ciclo | [Inicio](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1065) | Abrir vista | [01 · Inicio](01-inicio.md) |
| Encabezado ciclo | [Oferta académica](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1069) | Abrir vista | [02 · Oferta académica](02-oferta-academica.md) |
| Resumen de inscripción | [Botón / Matricularme en este ciclo](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1132) | Abrir vista | [05 · Iniciar sesión](05-iniciar-sesion.md) |
| Footer | [Ciclos](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-210) | Abrir vista | [02 · Oferta académica](02-oferta-academica.md) |
| Footer | [Sedes](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-212) | Abrir vista | [18 · Sedes](18-sedes.md) |
| Footer | [Concurso de becas](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-214) | Abrir vista | [19 · Concurso de becas(Proximamente)](19-concurso-becas.md) |
| Footer | [Clases compartidas](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-216) | Abrir vista | [20 · Clases compartidas](20-clases-compartidas.md) |
| Footer | [Matrícula en línea](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-219) | Abrir vista | [04 · Registro de estudiante](04-registro-estudiante.md) |
| Footer | [Intranet](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-221) | Abrir vista | [05 · Iniciar sesión](05-iniciar-sesion.md) |
| Footer | [Contacto e informes](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-223) | Abrir vista | [21 · Contacto e informes](21-contacto-informes.md) |
| Footer | [Grupo](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-248) | Abrir vista | [21 · Contacto e informes](21-contacto-informes.md) |
| Navbar | [Logo Nuevo Horizonte](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-256) | Abrir vista | [01 · Inicio](01-inicio.md) |
| Navbar | [Inicio](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-265) | Abrir vista | [01 · Inicio](01-inicio.md) |
| Navbar | [Ciclos](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-267) | Abrir vista | [02 · Oferta académica](02-oferta-academica.md) |
| Navbar | [Sedes](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-270) | Abrir vista | [18 · Sedes](18-sedes.md) |
| Navbar | [Becas](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-272) | Abrir vista | [19 · Concurso de becas(Proximamente)](19-concurso-becas.md) |
| Navbar | [Clases](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-276) | Abrir vista | [20 · Clases compartidas](20-clases-compartidas.md) |
| Navbar | [Contacto](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-278) | Abrir vista | [21 · Contacto e informes](21-contacto-informes.md) |
| Navbar | [Botón / Matricúlate](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-280) | Abrir vista | [04 · Registro de estudiante](04-registro-estudiante.md) |
| Navbar | [Botón / Intranet](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-285) | Abrir vista | [05 · Iniciar sesión](05-iniciar-sesion.md) |

Vistas del prototipo que enlazan a esta pantalla

[01 · Inicio](01-inicio.md), [02 · Oferta académica](02-oferta-academica.md).

## Captura completa

![03 · Detalle del ciclo](../capturas/pantallas/03-detalle-ciclo.png)
