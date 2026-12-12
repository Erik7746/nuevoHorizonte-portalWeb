# 14 · Admin · Ciclos y cursos

Gestionar el catálogo de ciclos y las asignaturas asociadas.

[Módulo Administración](../modulos/05-administracion.md) · [Abrir en Figma](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-17) · [Captura completa](../capturas/pantallas/14-admin-ciclos-cursos.png) · [Capas en ZIP](../capturas/capas/14-admin-ciclos-cursos.zip)

## Comportamiento del portal

- El catálogo permite ver ciclos, áreas, cursos del ciclo y su carga horaria. Las tablas distinguen los datos del curso base y su programación en un grupo. La asignación de docentes se realiza en los bloques horarios del grupo.
- Los cambios académicos se limitan a las sedes asignadas y los cambios globales a Administrador. Un ciclo o curso relacionado con matrículas conserva su historial. Su desactivación impide usarlo en nuevas programaciones.
- El detalle abre los grupos y horarios configurados para revisar fechas, sede, aula, turno, capacidad y oferta antes de publicar.

## Diseño del prototipo

- La tabla de ciclos incluye duración, inicio, cantidad de grupos, ocupación, estado y acciones. El ejemplo muestra ciclos abiertos y un borrador.
- Cada curso muestra área, carga semanal, docente, estado y acciones. La parte inferior se centra en los cursos del Ciclo Anual 2027.
- «Nuevo ciclo» abre el modal de registro. Agregar, editar y eliminar aparecen como acciones en la interfaz.

### Detalle de diseño — Tabla ciclos

![Tabla ciclos](../capturas/detalles/14-admin-ciclos-cursos.png)

## Capas principales

La lista respeta la jerarquía directa del marco en Figma. El ZIP contiene un índice con sus capas anidadas, la relación con el nodo padre y la imagen de cada capa.

| Capa | Tipo | Capas directas internas |
| --- | --- | --- |
| [Menú lateral](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-814) | Marco | 13 |
| [Barra superior](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-3476) | Marco | 6 |
| [Ciclos y cursos](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-3492) | Texto | 0 |
| [Gestiona la oferta académica: ciclos, cu](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-3493) | Texto | 0 |
| [Botón / Nuevo ciclo](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-3494) | Marco | 2 |
| [Pestañas](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-3500) | Marco | 5 |
| [Tabla ciclos](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-3515) | Marco | 55 |
| [Cursos del Ciclo Anual 2027](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-3604) | Texto | 0 |
| [Botón / Agregar curso](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-3605) | Marco | 2 |
| [Tabla cursos](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-3610) | Marco | 47 |

## Interacciones del prototipo en Figma

La tabla conserva las interacciones de Figma como referencia histórica. El apartado «Comportamiento del portal» define la navegación y las reglas que se implementarán.

| Sección | Control | Acción | Destino |
| --- | --- | --- | --- |
| Menú lateral | [Menú / Dashboard](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-824) | Abrir vista | [12 · Admin · Dashboard](12-admin-dashboard.md) |
| Menú lateral | [Menú / Estudiantes](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-832) | Abrir vista | [13 · Admin · Estudiantes](13-admin-estudiantes.md) |
| Menú lateral | [Menú / Horarios y vacantes](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-846) | Abrir vista | [16 · Admin · Horarios y vacantes](16-admin-horarios-vacantes.md) |
| Menú lateral | [Menú / Matrículas](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-852) | Abrir vista | [17 · Admin · Matrículas](17-admin-matriculas.md) |
| Menú lateral | [Menú / Sedes y aulas](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-860) | Abrir vista | [23 · Admin · Sedes y aulas](23-admin-sedes-aulas.md) |
| Menú lateral | [Menú / Informes y reportes](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-875) | Abrir vista | [24 · Admin · Informes y reportes](24-admin-informes-reportes.md) |
| Menú lateral | [Ver sitio público](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-885) | Abrir vista | [01 · Inicio](01-inicio.md) |
| Botón / Nuevo ciclo | [Botón / Nuevo ciclo](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-3494) | Abrir vista | [15 · Admin · Nuevo ciclo (modal)](15-admin-nuevo-ciclo.md) |

Vistas del prototipo que enlazan a esta pantalla

[15 · Admin · Nuevo ciclo (modal)](15-admin-nuevo-ciclo.md).

## Captura completa

![14 · Admin · Ciclos y cursos](../capturas/pantallas/14-admin-ciclos-cursos.png)
