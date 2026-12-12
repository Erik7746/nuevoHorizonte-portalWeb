# Portal de la Academia Preuniversitaria Nuevo Horizonte

Esta es la especificación funcional y técnica para implementar el sitio público y la intranet de la academia. Incluye admisión, matrícula, pagos, horarios y asistencia, atención y administración. El [mapa de la web](mapa-web.md) enumera todas las páginas y sus rutas.

**Stack.** Frontend React 19 con JavaScript, React Router 7, Vite 8, Tailwind CSS 4 y ESLint 9. Backend Node.js y Express 5 en JavaScript. MariaDB como base de datos con Prisma ORM. Frontend y backend son proyectos separados y se comunican por una API REST versionada. [Arquitectura](tecnica/01-arquitectura.md)

**Roles.** Administrador, Personal administrativo, Coordinador académico, Docente y Estudiante. Cada cuenta se asigna a un rol. La autorización limita la operación por sede, asignación docente o propiedad de los datos. [Matriz de permisos](modulos/08-roles-y-permisos.md)

**Primera versión.** Incluye el catálogo de ciclos, sedes, contacto, admisión y cuentas, matrícula, pagos de matrícula, intranet académica y gestión. Becas y clases compartidas quedan para una versión futura. Las mensualidades y los precios por ciclo se muestran como información. El portal cobra el derecho de matrícula.

Para ejecutar la entrega disponible y consultar cuáles de estos módulos ya puedes probar, abre la [guía de la aplicación](../README.md).

## Módulos funcionales

| Módulo | Cobertura |
| --- | --- |
| [Sitio público y admisión](modulos/01-sitio-publico.md) | Inicio, catálogo de ciclos, sedes, contacto y entrada a matrícula. |
| [Cuentas e intranet estudiantil](modulos/02-cuentas-y-panel-estudiante.md) | Verificación con correo, registro asistido, apoderados, acceso, perfil y panel. |
| [Matrícula](modulos/03-matricula.md) | Asistente, regla de cupos, reserva, vigencia, traslado y constancia. |
| [Pagos](modulos/04-pagos.md) | Transferencia, caja, Yape, PagoEfectivo, revisión, comprobantes y conciliación. |
| [Administración](modulos/05-administracion.md) | Gestión de oferta, estudiantes, matrículas, cobros, consultas, reportes y configuración. |
| [Datos y reglas transversales](modulos/06-datos-y-decisiones.md) | Responsables, fuentes operativas, fechas, unidades y configuración inicial. |
| [Coordinación académica y docencia](modulos/07-operacion-academica.md) | Horarios, cargas docentes, sesiones, asistencia, comunicados y panel docente. |
| [Roles y permisos](modulos/08-roles-y-permisos.md) | Matriz de acciones por rol y alcance de acceso. |

## Recorrido de una matrícula

1. El visitante compara la oferta y elige un ciclo. Crea o recupera su cuenta de estudiante, verifica el correo y completa los requisitos de perfil.
2. En la intranet, elige ciclo, área y grupo. El servidor verifica la vacante y crea la **reserva** con fecha de vencimiento. El estudiante puede descargar la orden de reserva.
3. El estudiante paga el derecho de matrícula. Transferencia y caja tienen validación operativa. Yape y PagoEfectivo se ofrecen mediante Culqi cuando sus métodos están configurados y habilitados. Un pago que requiere revisión tiene su propio estado visible.
4. El pago aprobado **confirma la matrícula** y habilita la constancia, el comprobante de pago, el horario personal y el registro de asistencia. Una reserva vencida libera su cupo según las reglas de matrícula y pagos.

[Flujo y estados de matrícula](modulos/03-matricula.md) · [Métodos y estados de pago](modulos/04-pagos.md)

## Documentación técnica

- [Arquitectura y organización de proyectos](tecnica/01-arquitectura.md).
- [Modelo de datos y restricciones](tecnica/02-modelo-de-datos.md).
- [Contrato de la API REST](tecnica/03-contrato-api.md).
- [Validación, despliegue y operación](tecnica/04-validacion-y-operacion.md).

## Diseño de referencia

Las [31 fichas de pantalla](capturas/README.md) conservan los diseños de Figma y dan el contexto de sus controles. Las fichas de becas y clases compartidas quedan como referencia para más adelante. Cuando el prototipo representa una navegación simplificada, se aplica el comportamiento definido en los módulos y en el mapa de la web.

- [Índice de capturas](capturas/README.md), con vistas completas, exportaciones aisladas e imágenes de capas.
- [Interacciones del prototipo](referencia/interacciones-figma.md), [árbol de capas](referencia/capas-figma.xml) e [inventario de capturas](referencia/inventario-capas.json).
- [Prototipo original en Figma](https://www.figma.com/design/wM6CIdTQxjeTGqm6zZ5px0/Academia-Pre-Nuevo-Horizonte?node-id=0-1).
