# Arquitectura de implementación

El portal se entrega como dos aplicaciones independientes. React renderiza el sitio público y los espacios por rol. Node.js aplica las reglas de negocio, entrega datos y documentos, y usa Prisma para persistirlos en MariaDB.

| Componente | Decisión |
| --- | --- |
| Frontend | React 19 con JavaScript, React Router 7, Vite 8, Tailwind CSS 4 y ESLint 9. Una aplicación web adaptable con cuatro áreas de navegación: pública, Estudiante, Docente y gestión interna. |
| Backend | Node.js con JavaScript, Express 5, bcryptjs, JWT, cookie-parser, dotenv y Nodemon en desarrollo. API REST modular con prefijo `/api/v1`. |
| Persistencia | MariaDB con tablas InnoDB, claves foráneas y codificación `utf8mb4`. Prisma ORM 7 con proveedor `mysql`, configuración en `prisma.config.js` y adaptador `@prisma/adapter-mariadb`. |
| Archivos | Almacenamiento privado compatible con S3 para vouchers y documentos archivados. MariaDB guarda las claves internas, metadatos y relaciones de cada archivo. |
| Procesos periódicos | Worker Node.js del backend para expiraciones, notificaciones y mantenimiento. Comparte código de dominio y la base con la API y se despliega como proceso independiente. |

Las versiones exactas de dependencias se fijan en los archivos de bloqueo de cada aplicación. El conector y las transacciones de Prisma se fijan en la rama 7 para conservar el contrato documentado con MariaDB. [Versiones de Node.js](https://nodejs.org/en/about/previous-releases) · [Express 5](https://expressjs.com/en/guide/migrating-5/) · [Vite](https://vite.dev/guide/) · [Conector Prisma para MySQL y MariaDB](https://www.prisma.io/docs/orm/v7/core-concepts/supported-databases/mysql) · [Transacciones de Prisma 7](https://www.prisma.io/docs/orm/v7/prisma-client/queries/transactions)

## Despliegue y desarrollo

- Organizar el repositorio en `frontend/` y `backend/`, con dependencias, compilación, pruebas y variables de entorno propias. El contrato OpenAPI se publica desde el backend y el cliente JavaScript sigue esa especificación.
- Producción comparte un origen HTTPS. El proxy entrega la distribución estática de React y dirige `/api/v1/*` al servicio Node.js. La configuración de respaldo a `index.html` solo aplica a rutas de la interfaz. Los recursos de API devuelven su propio `404` en JSON.
- En desarrollo, Vite reenvía `/api/v1` al backend local. La comunicación entre API, worker, MariaDB y almacenamiento ocurre en red privada. La integración de correo y el almacenamiento se configuran por ambiente.
- Cada ambiente usa su propia base, claves, almacenamiento y configuración. El proceso de despliegue ejecuta migraciones versionadas una sola vez antes de iniciar los procesos nuevos. MariaDB utiliza credenciales distintas para migraciones y ejecución diaria.

## Responsabilidades por aplicación

| Frontend | Backend |
| --- | --- |
| Rutas, navegación, formularios, validación inmediata y estados de carga, sesión expirada, error, vacío o éxito. | Autenticación, permisos por rol y objeto, validación definitiva y transiciones de estado. |
| Consumo de API mediante un cliente común, caché breve para consultas públicas e invalidación al completar una mutación. | Precios, cupos, horarios y restricciones con fuente única en MariaDB. |
| Representación del importe, zona horaria y estados devueltos por la API. | Cálculo decimal de dinero, comprobación de disponibilidad, generación y autorización de PDFs, vouchers y exportaciones. |
| Protección de rutas para orientar al usuario, manejo de foco, mensajes accesibles, diseño móvil y enlaces profundos. | Auditoría, tareas periódicas, archivos privados, generación de códigos y notificaciones. |

- Organizar el código React por funcionalidades y sus rutas. Los componentes compartidos contienen controles, tablas, etiquetas de estado y los diseños base. La sesión se consulta al cargar y se vuelve a validar tras cambios de cuenta.
- Organizar Express en módulos de identidad, catálogo, académico, matrícula, pagos, atención, reportes y documentos. El controlador traduce HTTP a una llamada de aplicación. El servicio decide permisos, reglas y transacciones. Prisma se utiliza detrás de esa capa.
- El servidor es la autoridad sobre elegibilidad, permisos, cupo, fechas, monto y confirmación. Antes de guardar una acción relevante el frontend muestra la respuesta vigente e identifica conflictos recuperables.
- El worker toma trabajos idempotentes y usa un bloqueo o concesión persistida en MariaDB para evitar ejecuciones paralelas sobre el mismo lote. Cada tarea registra su inicio, resultado e intentos.

El detalle de implementación está en el [modelo de datos](02-modelo-de-datos.md), el [contrato de API](03-contrato-api.md) y los [controles y criterios de entrega](04-validacion-y-operacion.md).
