# 04 · Registro de estudiante

Crear una cuenta para que un estudiante pueda acceder a la intranet y a la matrícula.

[Módulo Cuentas, intranet y panel del estudiante](../modulos/02-cuentas-y-panel-estudiante.md) · [Abrir en Figma](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-6) · [Captura completa](../capturas/pantallas/04-registro-estudiante.png) · [Capas en ZIP](../capturas/capas/04-registro-estudiante.zip)

## Comportamiento del portal

- El registro público crea una cuenta de Estudiante. Solicita nombres, apellidos, DNI de ocho dígitos, fecha de nacimiento, correo, celular y contraseña. Verifica el correo mediante el enlace de un solo uso en `/verificar-correo`. Los datos que faltan para matricularse se completan en Perfil.
- Si la fecha de nacimiento indica menos de 18 años, el formulario solicita los datos del apoderado y la autorización correspondiente a través de `/autorizar-apoderado`. La pantalla explica qué datos se usan y registra la aceptación del aviso de privacidad.
- Si llega desde un ciclo, el destino se conserva hasta verificar el correo y volver a iniciar sesión. El registro repetido ofrece recuperación mediante una respuesta que evita revelar cuentas ajenas. El personal recibe una invitación emitida por un Administrador.

## Diseño del prototipo

- Solicita nombres, apellidos, DNI, fecha de nacimiento, correo, celular, colegio, contraseña y confirmación de contraseña.
- El formulario muestra una indicación visual de contraseña segura, aceptación de términos y política, y una nota sobre el correo posterior al registro.
- «Crear cuenta» abre el panel inicial. Los accesos superiores permiten ir al sitio público o al inicio de sesión.

### Detalle de diseño — Campo / DNI

![Campo / DNI](../capturas/detalles/04-registro-estudiante.png)

## Capas principales

La lista respeta la jerarquía directa del marco en Figma. El ZIP contiene un índice con sus capas anidadas, la relación con el nodo padre y la imagen de cada capa.

| Capa | Tipo | Capas directas internas |
| --- | --- | --- |
| [Panel de marca](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1395) | Marco | 13 |
| [Grupo](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1427) | Marco | 2 |
| [Grupo](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1433) | Marco | 2 |
| [Registro de estudiante](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1437) | Texto | 0 |
| [Completa tus datos personales. Los usará](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1438) | Texto | 0 |
| [Campo / Nombres](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1439) | Marco | 2 |
| [Campo / Apellidos](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1443) | Marco | 2 |
| [Campo / DNI](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1447) | Marco | 2 |
| [Campo / Fecha de nacimiento](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1456) | Marco | 2 |
| [Campo / Correo electrónico](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1465) | Marco | 2 |
| [Campo / Celular](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1472) | Marco | 2 |
| [Campo / Colegio de procedencia](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1479) | Marco | 2 |
| [Campo / Contraseña](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1485) | Marco | 2 |
| [Campo / Confirmar contraseña](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1495) | Marco | 2 |
| [Grupo](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1502) | Marco | 5 |
| [Check activo](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1508) | Marco | 1 |
| [Acepto los términos de uso y la política](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1511) | Texto | 0 |
| [Botón / Crear cuenta](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1512) | Marco | 2 |
| [Al crear tu cuenta recibirás un correo d](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1518) | Texto | 0 |

## Interacciones del prototipo en Figma

La tabla conserva las interacciones de Figma como referencia histórica. El apartado «Comportamiento del portal» define la navegación y las reglas que se implementarán.

| Sección | Control | Acción | Destino |
| --- | --- | --- | --- |
| Panel de marca | [Logo Nuevo Horizonte](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1399) | Abrir vista | [01 · Inicio](01-inicio.md) |
| Grupo | [Grupo](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1427) | Abrir vista | [01 · Inicio](01-inicio.md) |
| Grupo | [Grupo](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1433) | Abrir vista | [05 · Iniciar sesión](05-iniciar-sesion.md) |
| Botón / Crear cuenta | [Botón / Crear cuenta](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=4-1512) | Abrir vista | [06 · Panel del estudiante](06-panel-estudiante.md) |

Vistas del prototipo que enlazan a esta pantalla

[01 · Inicio](01-inicio.md), [05 · Iniciar sesión](05-iniciar-sesion.md), [19 · Concurso de becas(Proximamente)](19-concurso-becas.md), [20 · Clases compartidas](20-clases-compartidas.md).

## Captura completa

![04 · Registro de estudiante](../capturas/pantallas/04-registro-estudiante.png)
