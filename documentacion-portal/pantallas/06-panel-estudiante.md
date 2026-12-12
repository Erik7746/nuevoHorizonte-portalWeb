# 06 · Panel del estudiante

Orientar al estudiante con cuenta creada que todavía tiene pendiente su matrícula.

[Módulo Cuentas, intranet y panel del estudiante](../modulos/02-cuentas-y-panel-estudiante.md) · [Abrir en Figma](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-8) · [Captura completa](../capturas/pantallas/06-panel-estudiante.png) · [Capas en ZIP](../capturas/capas/06-panel-estudiante.zip)

## Comportamiento del portal

- En `/estudiante`, el panel presenta el siguiente paso que corresponda. «Completar perfil» abre Perfil, «Continuar matrícula» recupera el borrador y «Iniciar matrícula» abre el selector si ya se cumplen los requisitos.
- Si hay una reserva vigente, el panel muestra grupo, plazo de pago y método de pago. La obligación muestra si está pendiente, en validación u observada. Al vencer, informa que el cupo fue liberado y ofrece elegir otro grupo si el periodo sigue abierto.
- Los avisos generales y ciclos abiertos se cargan desde la API. La matrícula confirmada abre el estado académico del [panel matriculado](22-panel-estudiante-matriculado.md), con acceso al horario y a la constancia. El historial de periodos previos se mantiene en la cuenta.

## Diseño del prototipo

- El encabezado ofrece iniciar matrícula o consultar la oferta. La tarjeta de avance pasa por cuenta creada, datos completos, matrícula y constancia.
- «Mis datos» resume identificación, contacto y colegio. «Ciclos con matrícula abierta» muestra tres opciones y «Avisos» enumera fechas académicas.
- «Iniciar matrícula» y los CTA de las tarjetas abren el paso 1. «Editar» abre el perfil.

### Detalle de diseño — Estado de matrícula

![Estado de matrícula](../capturas/detalles/06-panel-estudiante.png)

## Capas principales

La lista respeta la jerarquía directa del marco en Figma. El ZIP contiene un índice con sus capas anidadas, la relación con el nodo padre y la imagen de cada capa.

| Capa | Tipo | Capas directas internas |
| --- | --- | --- |
| [Barra del estudiante](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-296) | Marco | 12 |
| [Bienvenida](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1746) | Marco | 7 |
| [Estado de matrícula](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1764) | Marco | 17 |
| [Mis datos](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1797) | Marco | 10 |
| [Ciclos con matrícula abierta](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1809) | Marco | 20 |
| [Avisos](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1853) | Marco | 13 |

## Interacciones del prototipo en Figma

La tabla conserva las interacciones de Figma como referencia histórica. El apartado «Comportamiento del portal» define la navegación y las reglas que se implementarán.

| Sección | Control | Acción | Destino |
| --- | --- | --- | --- |
| Barra del estudiante | [Menú / Matrícula](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-311) | Abrir vista | [07 · Matrícula · Paso 1 · Ciclo y área](07-matricula-ciclo-area.md) |
| Barra del estudiante | [Menú / Mi horario](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-318) | Abrir vista | [22 · Panel del estudiante · Matriculado](22-panel-estudiante-matriculado.md) |
| Barra del estudiante | [Menú / Oferta académica](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-326) | Abrir vista | [02 · Oferta académica](02-oferta-academica.md) |
| Barra del estudiante | [Menú / Mi perfil](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-332) | Abrir vista | [11 · Mi perfil](11-mi-perfil.md) |
| Barra del estudiante | [Cerrar sesión](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-347) | Abrir vista | [01 · Inicio](01-inicio.md) |
| Bienvenida | [Botón / Iniciar matrícula](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1751) | Abrir vista | [07 · Matrícula · Paso 1 · Ciclo y área](07-matricula-ciclo-area.md) |
| Bienvenida | [Botón / Ver oferta académica](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1757) | Abrir vista | [02 · Oferta académica](02-oferta-academica.md) |
| Mis datos | [Editar](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1799) | Abrir vista | [11 · Mi perfil](11-mi-perfil.md) |
| Ciclos con matrícula abierta | [Ver toda la oferta](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1811) | Abrir vista | [02 · Oferta académica](02-oferta-academica.md) |
| Ciclos con matrícula abierta | [Botón / Matricularme](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1823) | Abrir vista | [07 · Matrícula · Paso 1 · Ciclo y área](07-matricula-ciclo-area.md) |
| Ciclos con matrícula abierta | [Botón / Matricularme](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1836) | Abrir vista | [07 · Matrícula · Paso 1 · Ciclo y área](07-matricula-ciclo-area.md) |
| Ciclos con matrícula abierta | [Botón / Matricularme](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1850) | Abrir vista | [07 · Matrícula · Paso 1 · Ciclo y área](07-matricula-ciclo-area.md) |

Vistas del prototipo que enlazan a esta pantalla

[04 · Registro de estudiante](04-registro-estudiante.md), [05 · Iniciar sesión](05-iniciar-sesion.md), [07 · Matrícula · Paso 1 · Ciclo y área](07-matricula-ciclo-area.md), [11 · Mi perfil](11-mi-perfil.md).

## Captura completa

![06 · Panel del estudiante](../capturas/pantallas/06-panel-estudiante.png)
