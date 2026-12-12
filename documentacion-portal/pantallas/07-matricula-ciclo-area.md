# 07 · Matrícula · Paso 1 · Ciclo y área

Registrar la elección inicial de ciclo, área, carrera y universidad de postulación.

[Módulo Matrícula en línea](../modulos/03-matricula.md) · [Abrir en Figma](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-9) · [Captura completa](../capturas/pantallas/07-matricula-ciclo-area.png) · [Capas en ZIP](../capturas/capas/07-matricula-ciclo-area.zip)

## Comportamiento del portal

- Para continuar dentro del asistente se elige un ciclo con matrícula abierta y un área ofrecida. El correo verificado permite acceder a la intranet. El perfil completo se exige al reservar. La carrera y universidad objetivo son opcionales y sirven para orientación.
- La selección de ciclo y área se guarda en un borrador. Cambiar de ciclo limpia grupo y horario si ya se habían seleccionado. El resumen se actualiza con los datos y precios del ciclo en la API.
- Los ciclos cerrados o sin grupos disponibles se muestran deshabilitados con el motivo. El borrador se puede retomar y permanece sin cupo hasta confirmar la reserva.

## Diseño del prototipo

- Presenta cuatro ciclos, tres áreas y un indicador de vacantes o próxima apertura. El ejemplo selecciona Anual 2027 e Ingenierías.
- Los campos de carrera y universidad complementan el área. El resumen separa el costo de matrícula y mensualidad, y deja grupo y horario por elegir.
- «Continuar: elegir grupo» abre el paso 2. «Volver a mi panel» abre el panel inicial.

### Detalle de diseño — Resumen de matrícula

![Resumen de matrícula](../capturas/detalles/07-matricula-ciclo-area.png)

## Capas principales

La lista respeta la jerarquía directa del marco en Figma. El ZIP contiene un índice con sus capas anidadas, la relación con el nodo padre y la imagen de cada capa.

| Capa | Tipo | Capas directas internas |
| --- | --- | --- |
| [Barra del estudiante](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-353) | Marco | 12 |
| [Matrícula en línea](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1929) | Texto | 0 |
| [Periodo académico 2027 · Completa los pa](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1930) | Texto | 0 |
| [Pasos de matrícula](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1931) | Marco | 15 |
| [1. Selecciona tu ciclo](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1951) | Texto | 0 |
| [Opción / Ciclo Anual 2027](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1952) | Marco | 6 |
| [Opción / Ciclo Semestral 2027-I](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1964) | Marco | 6 |
| [Opción / Ciclo Intensivo Verano](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1976) | Marco | 6 |
| [Opción / Ciclo Repaso Admisión](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1989) | Marco | 6 |
| [2. Área de tu carrera](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2001) | Texto | 0 |
| [Opción / Ingenierías](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2002) | Marco | 4 |
| [Opción / Ciencias de la Salud](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2012) | Marco | 4 |
| [Opción / Sociales y Humanidades](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2020) | Marco | 4 |
| [Campo / Carrera a la que postulas](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2030) | Marco | 2 |
| [Campo / Universidad a la que postulas](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2036) | Marco | 2 |
| [Aviso](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2042) | Marco | 2 |
| [Resumen de matrícula](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2048) | Marco | 19 |

## Interacciones del prototipo en Figma

La tabla conserva las interacciones de Figma como referencia histórica. El apartado «Comportamiento del portal» define la navegación y las reglas que se implementarán.

| Sección | Control | Acción | Destino |
| --- | --- | --- | --- |
| Barra del estudiante | [Logo Nuevo Horizonte](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-355) | Abrir vista | [06 · Panel del estudiante](06-panel-estudiante.md) |
| Barra del estudiante | [Menú / Mi panel](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-364) | Abrir vista | [06 · Panel del estudiante](06-panel-estudiante.md) |
| Barra del estudiante | [Menú / Mi horario](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-376) | Abrir vista | [22 · Panel del estudiante · Matriculado](22-panel-estudiante-matriculado.md) |
| Barra del estudiante | [Menú / Oferta académica](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-384) | Abrir vista | [02 · Oferta académica](02-oferta-academica.md) |
| Barra del estudiante | [Menú / Mi perfil](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-390) | Abrir vista | [11 · Mi perfil](11-mi-perfil.md) |
| Barra del estudiante | [Cerrar sesión](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-405) | Abrir vista | [01 · Inicio](01-inicio.md) |
| Resumen de matrícula | [Botón / Continuar: elegir grupo](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2071) | Abrir vista | [08 · Matrícula · Paso 2 · Grupo y horario](08-matricula-grupo-horario.md) |
| Resumen de matrícula | [Botón / Volver a mi panel](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2077) | Abrir vista | [06 · Panel del estudiante](06-panel-estudiante.md) |

Vistas del prototipo que enlazan a esta pantalla

[06 · Panel del estudiante](06-panel-estudiante.md), [08 · Matrícula · Paso 2 · Grupo y horario](08-matricula-grupo-horario.md), [09 · Matrícula · Paso 3 · Confirmación](09-matricula-confirmacion.md).

## Captura completa

![07 · Matrícula · Paso 1 · Ciclo y área](../capturas/pantallas/07-matricula-ciclo-area.png)
