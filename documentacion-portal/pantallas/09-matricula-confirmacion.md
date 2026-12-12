# 09 · Matrícula · Paso 3 · Confirmación

Revisar el expediente y las condiciones de matrícula antes de confirmarla.

[Módulo Matrícula en línea](../modulos/03-matricula.md) · [Abrir en Figma](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-11) · [Captura completa](../capturas/pantallas/09-matricula-confirmacion.png) · [Capas en ZIP](../capturas/capas/09-matricula-confirmacion.zip)

## Comportamiento del portal

- La revisión muestra los datos de identidad y contacto, ciclo, área, grupo, horario y precio. El estudiante acepta las condiciones de matrícula y puede corregir el perfil o el grupo, conservando el borrador.
- «Reservar vacante» valida cuenta y correo, perfil, autorización del apoderado cuando corresponda, periodo abierto, ausencia de otra matrícula vigente del estudiante en el periodo, compatibilidad horaria y cupo. La creación de la reserva y de la obligación de pago ocurre en la misma transacción.
- El mismo envío recupera la reserva ya creada si se reintenta. Si el cupo se agotó antes de confirmar, se vuelve a Grupo y horario con el formulario anterior intacto. Una reserva nueva dura hasta el menor de 48 horas y el cierre de matrícula.

## Diseño del prototipo

- «Datos del estudiante» recoge identificación y contacto. «Detalle de matrícula» expone ciclo, área/carrera, grupo, turno, horario, aula e inicio.
- Se muestran cuatro validaciones correctas en el ejemplo, además de una declaración de veracidad. El resumen conserva costos y selección.
- «Editar» abre Perfil, «Cambiar» vuelve al paso 1, «Atrás» al paso 2 y «Confirmar matrícula» lleva a la constancia.

### Detalle de diseño — Validaciones

![Validaciones](../capturas/detalles/09-matricula-confirmacion.png)

## Capas principales

La lista respeta la jerarquía directa del marco en Figma. El ZIP contiene un índice con sus capas anidadas, la relación con el nodo padre y la imagen de cada capa.

| Capa | Tipo | Capas directas internas |
| --- | --- | --- |
| [Barra del estudiante](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-470) | Marco | 12 |
| [Matrícula en línea](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2406) | Texto | 0 |
| [Revisa tus datos y confirma tu matrícula](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2407) | Texto | 0 |
| [Pasos de matrícula](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2408) | Marco | 15 |
| [Datos del estudiante](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2430) | Marco | 12 |
| [Detalle de matrícula](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2444) | Marco | 12 |
| [Validaciones](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2458) | Marco | 14 |
| [Declaración](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2484) | Marco | 2 |
| [Resumen de matrícula](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2489) | Marco | 21 |

## Interacciones del prototipo en Figma

La tabla conserva las interacciones de Figma como referencia histórica. El apartado «Comportamiento del portal» define la navegación y las reglas que se implementarán.

| Sección | Control | Acción | Destino |
| --- | --- | --- | --- |
| Barra del estudiante | [Logo Nuevo Horizonte](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-472) | Abrir vista | [06 · Panel del estudiante](06-panel-estudiante.md) |
| Barra del estudiante | [Menú / Mi panel](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-481) | Abrir vista | [06 · Panel del estudiante](06-panel-estudiante.md) |
| Barra del estudiante | [Menú / Matrícula](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-487) | Abrir vista | [07 · Matrícula · Paso 1 · Ciclo y área](07-matricula-ciclo-area.md) |
| Barra del estudiante | [Menú / Mi horario](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-494) | Abrir vista | [22 · Panel del estudiante · Matriculado](22-panel-estudiante-matriculado.md) |
| Barra del estudiante | [Menú / Oferta académica](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-502) | Abrir vista | [02 · Oferta académica](02-oferta-academica.md) |
| Barra del estudiante | [Menú / Mi perfil](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-508) | Abrir vista | [11 · Mi perfil](11-mi-perfil.md) |
| Barra del estudiante | [Cerrar sesión](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-523) | Abrir vista | [01 · Inicio](01-inicio.md) |
| Datos del estudiante | [Editar](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2432) | Abrir vista | [11 · Mi perfil](11-mi-perfil.md) |
| Detalle de matrícula | [Cambiar](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2446) | Abrir vista | [07 · Matrícula · Paso 1 · Ciclo y área](07-matricula-ciclo-area.md) |
| Resumen de matrícula | [Botón / Confirmar matrícula](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2514) | Abrir vista | [10 · Constancia de matrícula](10-constancia-matricula.md) |
| Resumen de matrícula | [Botón / Atrás](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2519) | Abrir vista | [08 · Matrícula · Paso 2 · Grupo y horario](08-matricula-grupo-horario.md) |

Vistas del prototipo que enlazan a esta pantalla

[08 · Matrícula · Paso 2 · Grupo y horario](08-matricula-grupo-horario.md).

## Captura completa

![09 · Matrícula · Paso 3 · Confirmación](../capturas/pantallas/09-matricula-confirmacion.png)
