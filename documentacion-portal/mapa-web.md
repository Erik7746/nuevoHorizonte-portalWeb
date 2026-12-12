# Mapa de la web y navegación

El portal tiene un sitio público, una intranet común y tres áreas privadas. Las rutas siguientes son de React. El backend publica recursos en `/api/v1`. [Contrato de la API](tecnica/03-contrato-api.md)

## Sitio público e identidad

| Ruta | Vista y acción principal |
| --- | --- |
| `/` | Inicio. Explorar oferta, revisar sedes, entrar a Intranet o comenzar matrícula. |
| `/ciclos` | Catálogo. Consulta por sede, área, turno, duración, universidad y disponibilidad. |
| `/ciclos/:slug` | Detalle del ciclo. Ver requisitos, plan, costos, fechas, horarios y grupos. Elegir grupo o comenzar matrícula. |
| `/sedes` | Sedes activas. Abrir mapa, ver horarios de atención y aplicar sede al catálogo. |
| `/contacto` | Canales institucionales, preguntas frecuentes y formulario de informes. |
| `/registro` | Crear una cuenta de Estudiante o continuar el registro asistido. |
| `/intranet` | Ingresar con correo y contraseña. Estudiantes también pueden usar DNI. Enviar al panel de rol o retomar el enlace permitido. |
| `/verificar-correo` | Consumir el enlace de verificación o solicitar uno nuevo si venció. |
| `/recuperar-contrasena` | Solicitar el enlace de recuperación. |
| `/restablecer-contrasena` | Validar enlace y establecer nueva contraseña. |
| `/activar-cuenta` | Aceptar invitación institucional o vincular el registro asistido con una cuenta. |
| `/autorizar-apoderado` | Confirmar la autorización con un enlace válido. |
| `/verificar-constancia/:token` | Verificar autenticidad con un token opaco. Muestra institución, código, ciclo, fecha de emisión y vigencia. |
| `/privacidad`, `/terminos` | Consultar el texto institucional vigente. |

En móvil, la cabecera usa un menú expandible con acceso visible a la intranet y matrícula. El pie mantiene los enlaces legales y de contacto. Las páginas de becas y clases compartidas del prototipo quedan fuera del mapa de lanzamiento.

## Estudiante

| Ruta | Vista |
| --- | --- |
| `/estudiante` | Panel condicionado por perfil, reserva, pago o matrícula confirmada. |
| `/estudiante/perfil` | Editar datos permitidos, gestionar apoderado, correo, contraseña y sesiones. |
| `/estudiante/matricula` | Matrículas, reservas, historial y acceso al asistente. |
| `/estudiante/matricula/nueva` | Asistente para ciclo y área, grupo y horario, y revisión. Conserva un borrador al cambiar de paso o ir al perfil. |
| `/estudiante/matricula/:matriculaId` | Detalle, estado, orden de reserva, constancia, comprobante y solicitud de cambio de grupo según estado. |
| `/estudiante/matricula/:matriculaId/pago` | Selector de métodos, obligaciones y fecha límite. Indica si hay una revisión o intento activo. |
| `/estudiante/matricula/:matriculaId/pago/estado` | Estado vigente, observaciones, confirmación y acceso al comprobante cuando corresponda. |
| `/estudiante/matricula/:matriculaId/pago/:metodo` | Paso de `transferencia`, `caja`, `yape` o `pago-efectivo`, con códigos y adjuntos según el método. |
| `/estudiante/horario` | Horario semanal, clases de hoy, docentes, cambios y descarga. |
| `/estudiante/asistencia` | Asistencia propia por fecha, curso y matrícula confirmada. |

El orden de entrada después de autenticar es retomar una ruta autorizada, aplicar una selección de ciclo o grupo válida cuando exista y, en los demás casos, abrir el panel. El campo de retorno acepta rutas internas autorizadas.

## Docente

| Ruta | Vista |
| --- | --- |
| `/docente` | Panel con sesiones, recordatorios de asistencia y comunicados. |
| `/docente/horario` | Agenda diaria o semanal de sus asignaciones. |
| `/docente/grupos` | Grupos asignados y acceso a sus listas mínimas. |
| `/docente/grupos/:grupoId` | Cursos, listado autorizado y sesiones relacionadas. |
| `/docente/sesiones/:sesionId/asistencia` | Consulta y registro de asistencia conforme a las fechas y permisos. |

## Gestión

| Ruta | Vista | Rol operativo, además de Administrador |
| --- | --- | --- |
| `/gestion` | Dashboard con periodo, sede e indicadores según rol. | Personal administrativo, Coordinador académico |
| `/gestion/estudiantes` y `/gestion/estudiantes/:estudianteId` | Búsqueda, ficha, registro asistido y rectificación. | Personal administrativo |
| `/gestion/periodos` y `/gestion/catalogos` | Periodos y catálogos institucionales. | Acceso reservado a Administrador |
| `/gestion/ciclos` y `/gestion/ciclos/:cicloId` | Ciclos, cursos y publicación. Nuevo ciclo abre un modal con validación. | Coordinador académico |
| `/gestion/grupos` y `/gestion/grupos/:grupoId` | Horarios, vacantes, sesiones y asignaciones. | Coordinador académico administra, Personal administrativo consulta |
| `/gestion/sedes-aulas` | Sedes y aulas, capacidades y asignaciones. | Coordinador académico gestiona aulas dentro de su sede, Personal administrativo consulta |
| `/gestion/matriculas` y `/gestion/matriculas/:matriculaId` | Altas asistidas, estado, historial, documentos, traslados y anulaciones. | Personal administrativo tramita, Coordinador académico valida traslados de su sede |
| `/gestion/pagos` y `/gestion/pagos/:pagoId` | Caja, transferencias, comprobantes, observaciones y conciliación. | Personal administrativo opera por sede |
| `/gestion/asistencia` | Control y rectificación de asistencia del periodo. | Coordinador académico |
| `/gestion/comunicados` | Redacción y publicación con audiencia y vigencia. | Coordinador académico |
| `/gestion/consultas` y `/gestion/consultas/:consultaId` | Bandeja de consultas, detalle y seguimiento por canal. | Personal administrativo |
| `/gestion/reportes` | Consultar y exportar informes PDF o Excel según permisos. | Personal administrativo, Coordinador académico |
| `/gestion/usuarios` | Invitaciones, roles, sedes, desactivación y auditoría de acceso. | Acceso reservado a Administrador |
| `/gestion/configuracion` | Canales, textos, días inhábiles, métodos de pago y configuración institucional. | Acceso reservado a Administrador |
| `/gestion/auditoria` | Historial de acciones institucionales y trazabilidad. | Acceso reservado a Administrador |

## Comportamiento común

- Una ruta privada con sesión caducada envía a Intranet. Un acceso fuera del rol o ámbito devuelve una vista con explicación y acceso al panel. Una ruta inexistente tiene página 404 con retorno a Inicio.
- Catálogos y listados conservan sus filtros al volver de un detalle. Formularios muestran errores junto al campo, conservan los datos válidos y requieren confirmación en anulaciones y rectificaciones.
- Formularios, selectores, pestañas y modales admiten teclado y foco visible. La información de estados usa texto además de color. Las páginas privadas identifican el rol y, donde corresponda, el contexto de sede. El sitio parte de las referencias visuales de [Figma](capturas/README.md).
- Un listado distingue espera, resultados, ausencia de resultados y error recuperable. Las acciones que pueden repetirse muestran su estado y el servidor evita duplicar reservas, cobros o documentos.
