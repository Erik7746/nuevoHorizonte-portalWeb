# Academia Preuniversitaria Nuevo Horizonte

El portal permite consultar la oferta académica y reservar una vacante en una sede de la academia. La aplicación web y la API viven en proyectos independientes. El alcance funcional previsto y las capturas del prototipo están en la [documentación del portal](documentacion-portal/README.md).

## Qué puedes probar

| Perfil | Recorrido disponible |
| --- | --- |
| Visitante | Consulta ciclos por área, sede, turno y disponibilidad. Revisa horarios y precios por ciclo, ubica las sedes y envía una consulta con número de referencia. |
| Estudiante | Crea y verifica su cuenta, recupera el acceso, completa el colegio y obtiene autorización del apoderado si es menor. Elige ciclo, área y grupo, guarda el borrador y consulta en su panel la sede, el importe y el código para pagar su reserva en caja. Ve el motivo si se rechaza el pago y la confirmación cuando se aprueba. En **Asistencia**, consulta su calendario mensual y sus marcas por clase. |
| Administrador | Consulta grupos, vacantes y solicitudes de admisión, e invita al equipo. En **Estudiantes** registra, consulta y corrige fichas. En **Matrículas** consulta el historial de cada registro de las sedes operativas. |
| Personal administrativo | En sus sedes, gestiona fichas desde **Estudiantes** y consulta reservas, pagos e historial desde **Matrículas**. En **Reservas y pagos en caja** aprueba el cobro por el importe exacto o registra un rechazo con motivo. También consulta estudiantes por grupo y solicitudes de admisión. |
| Coordinador académico | Crea y edita ciclos, cursos, aulas y grupos de sus sedes. Programa bloques semanales por curso y aula, asigna docentes y publica la oferta. |
| Docente | Consulta sus bloques semanales y abre **Asistencia** para registrar presente, tardanza, ausente o justificada en sus clases. Puede corregir las marcas hasta 24 horas después de terminar la clase. |

Las reservas duran hasta 48 horas y vencen antes si cierra la admisión del ciclo. La reserva genera un derecho de matrícula pendiente en soles que se paga presencialmente en la sede del grupo. La aprobación en caja confirma la matrícula. Si se rechaza un pago, el estudiante puede corregirlo antes de que venza la reserva. Otros medios de pago, las constancias y los reportes corresponden a entregas posteriores.

La **Sede Central** es la única sede operativa por ahora. Juliaca y Bellavista conservan sus registros con `Campus.active = false`. En **Gestión académica**, registra cursos y aulas, crea un ciclo como borrador y agrega sus grupos antes de publicarlo. Coordinación puede editar los datos de un ciclo sin sede responsable cuando sus grupos operativos pertenecen a una sola sede de su ámbito. Los grupos que ya existían conservan su horario general hasta que se guardan sus bloques.

## Requisitos

- Node.js 24.12 o posterior compatible con las dependencias (desarrollo comprobado con Node.js 26).
- npm, MariaDB en ejecución y una base UTF-8 con un usuario que pueda aplicar las migraciones.
- Dos terminales para ejecutar la API y el frontend.

## API y base de datos

Desde la raíz del proyecto, prepara la configuración inicial una sola vez. Si ya tienes un archivo `.env`, conserva los valores de tu instalación.

```sh
cd backend-NH
npm ci
cp -n .env.example .env
node -e "console.log(require('node:crypto').randomBytes(48).toString('hex'))"
```

Guarda el valor generado en `JWT_SECRET`. Asigna a `DATABASE_URL` la conexión de MariaDB con el formato `mysql://usuario:clave@127.0.0.1:3306/nombre_base`. Codifica los caracteres reservados del usuario y la contraseña en la URL. Para desarrollo local, utiliza `WEB_ORIGIN=http://localhost:5173` y `PORT=3001`.

```sh
npm run db:generate
npm run db:migrate
npm run db:seed
npm run dev
```

La semilla carga cuatro ciclos, una sede operativa y dos inactivas, con doce grupos de ejemplo en total. Sus precios, horarios, direcciones y cupos sirven para probar el recorrido. Las ejecuciones posteriores conservan los registros existentes. Prisma usa el proveedor `mysql` y el adaptador `@prisma/adapter-mariadb`. Express comprueba la conexión en `GET /api/v1/health`.

### MariaDB del equipo

El entorno de desarrollo de esta copia usa `NuevoHorizonteData` en `127.0.0.1:3306`. Una vez aplicadas las migraciones, inicia la API y el frontend con `npm run dev` en sus respectivas carpetas. Si el servicio de base de datos está detenido en Linux con systemd, inícialo con `sudo systemctl start mariadb`.

## Aplicación web

En la segunda terminal, desde la raíz del proyecto, ejecuta lo siguiente.

```sh
cd frontend-NH
npm ci
npm run dev
```

Abre [el portal local](http://localhost:5173). Vite envía las peticiones a `/api` al proceso Express del puerto 3001. Si cambias los puertos de desarrollo, actualiza el proxy en [vite.config.js](frontend-NH/vite.config.js) y el origen permitido en el entorno de la API.

## Cuentas y correo en desarrollo

El registro público crea una cuenta de Estudiante. Con `SMTP_URL` vacío y `NODE_ENV=development`, los correos de verificación, apoderado, invitación y recuperación se guardan como texto en `backend-NH/.local/correo/`. Abre el último mensaje dirigido al destinatario de prueba y sigue su enlace. Guarda este directorio únicamente en tu máquina. En producción, la API exige SMTP y un origen HTTPS.

En el `.env` del backend, `REQUIRE_STUDENT_EMAIL_VERIFICATION=false` permite ingresar y reservar con una cuenta estudiantil creada por registro web aunque el correo siga pendiente. El valor predeterminado es `true`. Reinicia la API para aplicar el cambio. Las invitaciones de cuentas asistidas o internas y la autorización del apoderado conservan sus propios enlaces.

En **Estudiantes → Registrar estudiante**, el personal puede dar de alta una ficha. El destinatario verifica el correo, elige su contraseña y acepta los términos desde el enlace de activación. Las correcciones de identidad quedan registradas en la ficha con motivo y responsable.

Para iniciar el equipo, ejecuta este comando en `backend-NH/` con los datos del primer Administrador y abre el enlace de activación recibido. El destinatario elige su propia contraseña. Desde **Mi panel → Cuentas del equipo**, ese administrador puede invitar al resto e indicar sus sedes cuando corresponda.

```sh
npm run admin:inicial -- admin@example.test "Nombre" "Apellido"
```

### Cuentas de prueba

En `backend-NH/`, ejecuta `npm run db:seed:cuentas` después de sembrar el catálogo. Esta semilla de desarrollo crea un usuario por rol. Personal administrativo y Coordinación tienen acceso a la Sede Central. Docencia recibe un grupo del ciclo Anual si hay uno sin asignar.

Los correos y contraseñas generadas están en `backend-NH/.local/cuentas-prueba.json`. Los usuarios ya están verificados y pueden ingresar por [Intranet](http://localhost:5173/intranet). Volver a ejecutar la semilla reutiliza las cuentas y las credenciales de ese archivo. En una base que ya tenga el Administrador de prueba, puedes invitar al equipo desde su panel.

## Verificación

En `frontend-NH/`, ejecuta `npm run lint` y `npm run build`. El resultado estático se genera en `dist/`. Al servir esa carpeta, dirige `/api` a Express y configura el resto de las rutas de navegación para cargar `index.html`.

En `backend-NH/`, con ambas aplicaciones activas, base de desarrollo sembrada y buzón de correo local, ejecuta `npm run test:integration`. Las pruebas verifican invitaciones, permisos por rol y sede, último cupo y liberación de reservas. También comprueban el rechazo con motivo, el importe exacto, el bloqueo de cobros vencidos y la confirmación única ante aprobaciones simultáneas. La prueba de Coordinación verifica la edición y publicación de la oferta, la agenda docente y los cruces de horarios de grupos, aulas, docentes y matrículas vigentes.
