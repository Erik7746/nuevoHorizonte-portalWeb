# 15 · Admin · Nuevo ciclo (modal)

Ingresar la configuración inicial de un ciclo dentro de un modal.

[Módulo Administración](../modulos/05-administracion.md) · [Abrir en Figma](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-18) · [Captura completa](../capturas/pantallas/15-admin-nuevo-ciclo.png) · [Capas en ZIP](../capturas/capas/15-admin-nuevo-ciclo.zip)

## Comportamiento del portal

- El modal pide nombre, periodo, fechas de clases y de matrícula, áreas, requisitos, descripción pública, monto de matrícula y plan de precios. La duración se calcula con las fechas. El servidor exige que el inicio sea anterior al fin y que el calendario de inscripción sea compatible con el ciclo.
- La primera operación guarda un borrador. La apertura requiere al menos un grupo programado, con aula habilitada, cupo positivo, horarios válidos y los datos públicos del ciclo.
- Guardar mantiene el formulario abierto si hay errores y señala los campos correspondientes. Cerrar con cambios sin guardar pide confirmación. Los cupos se configuran por grupo.

## Diseño del prototipo

- Recoge nombre, inicio, fin, duración y mensualidad referencial. También permite seleccionar áreas, turnos y vacantes y muestra un interruptor para abrir la matrícula al guardar.
- El modal aparece sobre Ciclos y cursos con un fondo oscurecido. Cerrar, cancelar, pulsar el fondo o guardar vuelve a la pantalla de ciclos.

### Detalle de diseño — Modal · Registrar nuevo ciclo

![Modal · Registrar nuevo ciclo](../capturas/detalles/15-admin-nuevo-ciclo.png)

## Capas principales

La lista respeta la jerarquía directa del marco en Figma. El ZIP contiene un índice con sus capas anidadas, la relación con el nodo padre y la imagen de cada capa.

| Capa | Tipo | Capas directas internas |
| --- | --- | --- |
| [Menú lateral](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-898) | Marco | 13 |
| [Barra superior](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-3746) | Marco | 6 |
| [Ciclos y cursos](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-3762) | Texto | 0 |
| [Gestiona la oferta académica: ciclos, cu](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-3763) | Texto | 0 |
| [Botón / Nuevo ciclo](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-3764) | Marco | 2 |
| [Pestañas](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-3769) | Marco | 5 |
| [Tabla ciclos](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-3784) | Marco | 55 |
| [Cursos del Ciclo Anual 2027](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-3873) | Texto | 0 |
| [Botón / Agregar curso](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-3874) | Marco | 2 |
| [Tabla cursos](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-3879) | Marco | 47 |
| [Fondo oscuro (overlay)](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-3962) | Rectángulo redondeado | 0 |
| [Modal · Registrar nuevo ciclo](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-3964) | Marco | 23 |

## Interacciones del prototipo en Figma

La tabla conserva las interacciones de Figma como referencia histórica. El apartado «Comportamiento del portal» define la navegación y las reglas que se implementarán.

| Sección | Control | Acción | Destino |
| --- | --- | --- | --- |
| Menú lateral | [Menú / Dashboard](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-908) | Abrir vista | [12 · Admin · Dashboard](12-admin-dashboard.md) |
| Menú lateral | [Menú / Estudiantes](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-916) | Abrir vista | [13 · Admin · Estudiantes](13-admin-estudiantes.md) |
| Menú lateral | [Menú / Ciclos y cursos](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-924) | Abrir vista | [14 · Admin · Ciclos y cursos](14-admin-ciclos-cursos.md) |
| Menú lateral | [Menú / Horarios y vacantes](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-931) | Abrir vista | [16 · Admin · Horarios y vacantes](16-admin-horarios-vacantes.md) |
| Menú lateral | [Menú / Matrículas](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-937) | Abrir vista | [17 · Admin · Matrículas](17-admin-matriculas.md) |
| Menú lateral | [Menú / Sedes y aulas](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-945) | Abrir vista | [23 · Admin · Sedes y aulas](23-admin-sedes-aulas.md) |
| Menú lateral | [Menú / Informes y reportes](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-960) | Abrir vista | [24 · Admin · Informes y reportes](24-admin-informes-reportes.md) |
| Menú lateral | [Ver sitio público](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-970) | Abrir vista | [01 · Inicio](01-inicio.md) |
| Fondo oscuro (overlay) | [Fondo oscuro (overlay)](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-3962) | Abrir vista | [14 · Admin · Ciclos y cursos](14-admin-ciclos-cursos.md) |
| Modal · Registrar nuevo ciclo | [Cerrar](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-3971) | Abrir vista | [14 · Admin · Ciclos y cursos](14-admin-ciclos-cursos.md) |
| Modal · Registrar nuevo ciclo | [Botón / Guardar ciclo](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-4055) | Abrir vista | [14 · Admin · Ciclos y cursos](14-admin-ciclos-cursos.md) |
| Modal · Registrar nuevo ciclo | [Botón / Cancelar](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-4060) | Abrir vista | [14 · Admin · Ciclos y cursos](14-admin-ciclos-cursos.md) |

Vistas del prototipo que enlazan a esta pantalla

[14 · Admin · Ciclos y cursos](14-admin-ciclos-cursos.md).

## Captura completa

![15 · Admin · Nuevo ciclo (modal)](../capturas/pantallas/15-admin-nuevo-ciclo.png)
