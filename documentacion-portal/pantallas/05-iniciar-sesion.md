# 05 · Iniciar sesión

Dar acceso a la intranet con correo o DNI y contraseña.

[Módulo Cuentas, intranet y panel del estudiante](../modulos/02-cuentas-y-panel-estudiante.md) · [Abrir en Figma](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-7) · [Captura completa](../capturas/pantallas/05-iniciar-sesion.png) · [Capas en ZIP](../capturas/capas/05-iniciar-sesion.zip)

## Comportamiento del portal

- `/intranet` ofrece un formulario compartido para los cinco roles. Estudiante usa correo o DNI y contraseña. Los roles internos ingresan con su correo y contraseña. El backend determina el rol y envía a Estudiante a `/estudiante`, Docente a `/docente` y los demás roles a `/gestion`.
- Si un estudiante empezó desde un ciclo, una sesión válida recupera ese destino. La redirección admite rutas propias compatibles con su rol.
- La solicitud en `/recuperar-contrasena` envía al correo verificado un enlace temporal de un solo uso a `/restablecer-contrasena`. El formulario aplica límites de intentos y devuelve el mismo mensaje ante credenciales incorrectas. «Cerrar sesión» invalida la sesión del servidor.

## Diseño del prototipo

- El formulario incluye «Recordarme», recuperación de contraseña, botón de ingreso y enlace a registro. El panel de marca enumera las opciones que el estudiante encontrará al entrar.
- «Ingresar» navega al panel inicial de estudiante. El texto introductorio pide seleccionar un tipo de acceso.

### Detalle de diseño — Botón / Ingresar

![Botón / Ingresar](../capturas/detalles/05-iniciar-sesion.png)

## Capas principales

La lista respeta la jerarquía directa del marco en Figma. El ZIP contiene un índice con sus capas anidadas, la relación con el nodo padre y la imagen de cada capa.

| Capa | Tipo | Capas directas internas |
| --- | --- | --- |
| [Panel de marca](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1519) | Marco | 13 |
| [Grupo](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1551) | Marco | 2 |
| [Iniciar sesión](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1557) | Texto | 0 |
| [Selecciona tu tipo de acceso e ingresa t](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1558) | Texto | 0 |
| [Campo / Correo o DNI](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1574) | Marco | 2 |
| [Campo / Contraseña](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1581) | Marco | 2 |
| [Check activo](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1591) | Marco | 1 |
| [Recordarme](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1594) | Texto | 0 |
| [¿Olvidaste tu contraseña?](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1595) | Texto | 0 |
| [Botón / Ingresar](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1596) | Marco | 2 |
| [Rect](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1603) | Rectángulo redondeado | 0 |
| [Frame](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1604) | Marco | 1 |
| [Grupo](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1606) | Marco | 2 |

## Interacciones del prototipo en Figma

La tabla conserva las interacciones de Figma como referencia histórica. El apartado «Comportamiento del portal» define la navegación y las reglas que se implementarán.

| Sección | Control | Acción | Destino |
| --- | --- | --- | --- |
| Panel de marca | [Logo Nuevo Horizonte](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1523) | Abrir vista | [01 · Inicio](01-inicio.md) |
| Grupo | [Grupo](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1551) | Abrir vista | [01 · Inicio](01-inicio.md) |
| Botón / Ingresar | [Botón / Ingresar](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1596) | Abrir vista | [06 · Panel del estudiante](06-panel-estudiante.md) |
| Grupo | [Grupo](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1606) | Abrir vista | [04 · Registro de estudiante](04-registro-estudiante.md) |

Vistas del prototipo que enlazan a esta pantalla

[02 · Oferta académica](02-oferta-academica.md), [03 · Detalle del ciclo](03-detalle-ciclo.md), [04 · Registro de estudiante](04-registro-estudiante.md).

## Captura completa

![05 · Iniciar sesión](../capturas/pantallas/05-iniciar-sesion.png)
