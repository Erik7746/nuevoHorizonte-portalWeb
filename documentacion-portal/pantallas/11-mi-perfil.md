# 11 · Mi perfil

Consultar y mantener actualizados los datos del estudiante.

[Módulo Cuentas, intranet y panel del estudiante](../modulos/02-cuentas-y-panel-estudiante.md) · [Abrir en Figma](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-13) · [Captura completa](../capturas/pantallas/11-mi-perfil.png) · [Capas en ZIP](../capturas/capas/11-mi-perfil.zip)

## Comportamiento del portal

- El estudiante puede consultar su identidad, correo verificado, contacto, colegio y datos del apoderado. Puede editar celular, colegio, año de egreso y datos del apoderado.
- Las correcciones de DNI o identidad se gestionan por Personal administrativo con una razón auditada. Cambiar de correo solicita verificación del nuevo correo y conserva el canal anterior mientras se completa. El cambio de contraseña requiere autenticar de nuevo.
- Guardar o cancelar devuelve al flujo que abrió el perfil cuando el destino es propio y válido. Si la cuenta se abrió desde confirmación, se conserva el borrador y se vuelven a validar sus condiciones antes de reservar.

## Diseño del prototipo

- La tarjeta muestra identidad, identificador de estudiante, verificación, contacto, antigüedad y estado de matrícula del ejemplo.
- El formulario separa datos personales de contacto y apoderado. Incluye colegio, año de egreso y datos de contacto del apoderado.
- «Guardar cambios» y «Cancelar» vuelven al panel inicial. El cambio de contraseña se muestra como acción del perfil.

### Detalle de diseño — Datos personales

![Datos personales](../capturas/detalles/11-mi-perfil.png)

## Capas principales

La lista respeta la jerarquía directa del marco en Figma. El ZIP contiene un índice con sus capas anidadas, la relación con el nodo padre y la imagen de cada capa.

| Capa | Tipo | Capas directas internas |
| --- | --- | --- |
| [Barra del estudiante](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-588) | Marco | 12 |
| [Mi perfil](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2792) | Texto | 0 |
| [Mantén tus datos actualizados para agili](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2793) | Texto | 0 |
| [Tarjeta de perfil](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2794) | Marco | 15 |
| [Datos personales](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2832) | Marco | 7 |
| [Contacto y apoderado](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2870) | Marco | 5 |
| [Botón / Guardar cambios](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2900) | Marco | 2 |
| [Botón / Cancelar](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2905) | Marco | 1 |

## Interacciones del prototipo en Figma

La tabla conserva las interacciones de Figma como referencia histórica. El apartado «Comportamiento del portal» define la navegación y las reglas que se implementarán.

| Sección | Control | Acción | Destino |
| --- | --- | --- | --- |
| Barra del estudiante | [Logo Nuevo Horizonte](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-590) | Abrir vista | [06 · Panel del estudiante](06-panel-estudiante.md) |
| Barra del estudiante | [Menú / Mi panel](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-599) | Abrir vista | [06 · Panel del estudiante](06-panel-estudiante.md) |
| Barra del estudiante | [Menú / Matrícula](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-605) | Abrir vista | [07 · Matrícula · Paso 1 · Ciclo y área](07-matricula-ciclo-area.md) |
| Barra del estudiante | [Menú / Mi horario](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-612) | Abrir vista | [22 · Panel del estudiante · Matriculado](22-panel-estudiante-matriculado.md) |
| Barra del estudiante | [Menú / Oferta académica](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-620) | Abrir vista | [02 · Oferta académica](02-oferta-academica.md) |
| Barra del estudiante | [Cerrar sesión](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=20-640) | Abrir vista | [01 · Inicio](01-inicio.md) |
| Botón / Guardar cambios | [Botón / Guardar cambios](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2900) | Abrir vista | [06 · Panel del estudiante](06-panel-estudiante.md) |
| Botón / Cancelar | [Botón / Cancelar](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-2905) | Abrir vista | [06 · Panel del estudiante](06-panel-estudiante.md) |

Vistas del prototipo que enlazan a esta pantalla

[06 · Panel del estudiante](06-panel-estudiante.md), [09 · Matrícula · Paso 3 · Confirmación](09-matricula-confirmacion.md).

## Captura completa

![11 · Mi perfil](../capturas/pantallas/11-mi-perfil.png)
