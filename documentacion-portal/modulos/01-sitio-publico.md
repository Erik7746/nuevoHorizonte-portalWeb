# Sitio público y admisión

El sitio público ayuda a elegir un ciclo, comparar horarios y vacantes, ubicar una sede y contactar a admisión. Funciona sin cuenta en escritorio y móvil. El encabezado ofrece **Inicio**, **Ciclos**, **Sedes**, **Contacto**, **Intranet** y **Matricúlate**. El pie incluye datos oficiales de atención, enlaces útiles, términos y privacidad.

## Páginas y acciones

| Página | Diseño funcional |
| --- | --- |
| [Inicio](../pantallas/01-inicio.md) | Mensaje institucional, acceso a matrícula, ciclos destacados, áreas académicas, resumen de pasos y sedes. La tarjeta de vacantes muestra grupos de un ciclo publicado y enlaza a sus horarios. |
| [Ciclos](../pantallas/02-oferta-academica.md) | Catálogo con búsqueda por nombre, filtros, orden por próxima fecha de inicio y vacantes por grupo. Cada tarjeta abre su detalle específico. |
| [Detalle del ciclo](../pantallas/03-detalle-ciclo.md) | Nombre, fechas, duración, áreas, cursos, horas semanales, precios, requisitos y grupos por sede con turno y horario. El plan de estudios se descarga cuando el ciclo tiene un PDF publicado. |
| [Sedes](../pantallas/18-sedes.md) | Sedes activas con dirección, referencia, atención y canales. «Cómo llegar» abre el enlace de mapa configurado. «Ver ciclos» abre el catálogo con la sede preseleccionada. Un recorrido 360° aparece solo cuando se configura su URL oficial. |
| [Contacto](../pantallas/21-contacto-informes.md) | Canal telefónico, WhatsApp, correo y preguntas frecuentes. El formulario crea una consulta en la bandeja de gestión y muestra un número de referencia. |
| [Registro](../pantallas/04-registro-estudiante.md) e [Intranet](../pantallas/05-iniciar-sesion.md) | Las personas sin cuenta pueden registrarse como estudiantes. La intranet identifica a cada usuario y abre su espacio según el rol asignado. |

## Catálogo, precios y disponibilidad

- Los filtros combinables son periodo, área, sede, turno, duración, universidad de destino y «Solo con vacantes». Las opciones provienen de los ciclos y grupos publicados. El filtro de universidad usa las universidades de destino asociadas al ciclo. La URL conserva los filtros al compartir el resultado o volver de un detalle. «Limpiar filtros» vuelve al catálogo general. Si la búsqueda queda vacía, se puede quitar filtros o contactar a admisión.
- El catálogo muestra ciclos publicados con inscripciones futuras o abiertas, y mientras duren sus clases. La etiqueta operativa se deriva de fechas y cupos. «Próximamente» muestra la fecha de apertura, «Matrícula abierta» ofrece elegir grupo y «Últimas vacantes» se aplica a un grupo con al menos 90 % de ocupación y alguna plaza libre. «Agotado» muestra cero vacantes y «Matrícula cerrada» conserva la información del ciclo sin aceptar reservas.
- La búsqueda y la selección de sede afectan qué grupos se muestran. El catálogo permite consultar el total por ciclo y el detalle muestra el total por grupo. **Vacantes** significa plazas libres. La ocupación interna se presenta como plazas ocupadas sobre capacidad. [Regla de cupos](03-matricula.md)
- Cada ciclo tiene un derecho de matrícula en soles y un precio académico con unidad **mensual** o **por ciclo completo**, configurados en gestión. Antes de reservar se muestra qué importe se cobrará y qué precio es informativo. Los valores del prototipo son ejemplos.
- En Inicio, «Matricúlate» abre el catálogo si la persona aún no eligió un ciclo. Desde el detalle, se conserva el ciclo y, si se eligió, el grupo al pasar por inicio de sesión o registro. La selección se verifica al retomar el flujo. Un estudiante autenticado entra a su asistente. Los roles internos pueden navegar el catálogo y gestionar matrículas desde su espacio.

## Consultas y contenidos

- El formulario solicita nombres y apellidos, celular, correo, mensaje y autorización de contacto. Sede y ciclo de interés son opcionales. Si la consulta tiene sede, se asigna a esa bandeja. Sin preferencia, se asigna a la sede principal. Un reenvío técnico conserva la referencia de la misma consulta.
- El CTA de WhatsApp usa el número oficial de la sede elegida o de la sede principal. El mensaje inicial puede incluir el nombre del ciclo. La web muestra el correo y horario de atención configurados.
- Las preguntas frecuentes cubren requisitos, reserva, cambios de grupo, comprobantes y constancia. El contenido se ajusta a los procesos del portal. Los valores operativos vienen de Gestión.
- Becas y Clases compartidas quedan fuera de esta versión. El menú, los llamados a la acción y el buscador ofrecen las secciones del alcance vigente.

## Criterios de aceptación

- Dos ciclos publicados distintos abren sus propios detalles. El visitante puede filtrar por una sede, abrir un ciclo y regresar con sus filtros activos.
- Al agotarse el último grupo que cumple los filtros, la oferta deja de ofrecer reserva para ese resultado. Una disponibilidad mostrada en una vista antigua se revalida al reservar.
- El envío válido devuelve una referencia y aparece en la sede correspondiente. Los errores conservan el texto del formulario y permiten corregirlo.
- El encabezado, las tarjetas, el formulario y el selector de horarios permiten navegar con teclado y adaptan su disposición en pantalla pequeña.
