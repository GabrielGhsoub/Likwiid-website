import type { DirectMarketContent } from '../types'

const es: DirectMarketContent = {
  market: 'schools',
  lang: 'es',
  docTitle: 'Sistema de reservas para escuelas y cursos | Likwiid',
  description:
    'Reservas de cursos y clases en la web de su escuela: plazas por sesión, cursos de varios días y una señal con tarjeta que asegura la plaza. Sin comisiones.',
  crumb: 'Escuelas y cursos',
  eyebrow: 'Likwiid Direct para escuelas y cursos',
  h1: 'Reservas de cursos y clases en la web de su escuela, con la plaza pagada antes del día.',
  lead: 'El alumno elige la fecha y paga una señal que le guarda la plaza, en la web de su escuela. Cada reserva le llega a usted directamente.',
  intro: [
    'Una autoescuela o una escuela náutica, una escuela de surf o de idiomas, un taller de cocina, una visita guiada: todas venden una plaza en una sesión con fecha, y la mayoría sigue cerrando esas reservas por teléfono, WhatsApp y correo. Cada plaza cuesta varios mensajes para acordar la fecha, pedir los datos y cobrar la señal, y aun así una sesión puede quedarse con una plaza vacía o con un alumno de más.',
    'Likwiid Direct recibe esas reservas en la web que ya tiene. Cada sesión tiene su número de plazas, el alumno ve cuántas quedan, y una señal con tarjeta o una solicitud asegura la plaza. El dinero llega a su propia cuenta de pagos, sin comisión por reserva.',
  ],
  demo: 'escuela-likwiid',
  ctaDemo: 'Pruebe la demo de escuela',
  ctaTalk: 'Haga una pregunta',
  demoNote:
    'Escuela Likwiid es una escuela de vela ficticia, en español e inglés, con cursos de varios días, plazas por sesión y un paso de documentos. Es una demo, no la escuela real de más abajo. Los archivos no salen de su navegador y el pago es simulado.',
  sections: [
    {
      kind: 'proof',
      id: 'proof',
      title: 'Ya funciona en una escuela náutica de Valencia',
      body: 'La Escuela Náutica de Valencia imparte la Licencia de Navegación, con prácticas en su propio barco y cinco plazas por día. Desde el 15 de octubre de 2026, sus alumnos eligen un día de curso, rellenan sus datos y pagan con tarjeta la señal de su plaza, en el dominio de la escuela y en su propia cuenta de Stripe. La escuela gestiona sus días y plazas desde su propio panel, y añade a la misma lista a los alumnos que reservan por teléfono. Hicimos esa página para la escuela. Likwiid Direct es la misma idea, preparada para escuelas y cursos como el suyo.',
      linkLabel: 'Leer cómo funciona la página de reservas de la escuela',
      to: '/work/escuela-nautica-valencia',
    },
    {
      kind: 'points',
      id: 'today',
      title: 'Dónde fallan las reservas de cursos',
      items: [
        'Cada plaza cuesta varios mensajes de WhatsApp o llamadas para acordar la fecha, pedir los datos y cobrar la señal.',
        'Dos personas se quedan con la última plaza de la misma sesión, porque la lista está repartida entre una libreta y un chat.',
        'Un alumno dice que sí, nunca paga la señal, y la plaza se queda vacía.',
        'Un curso de varios días se reserva como una clase suelta, y las fechas se pierden entre mensajes.',
        'Las plataformas de reservas se quedan una comisión de cada plaza que venden.',
      ],
    },
    {
      kind: 'steps',
      id: 'flow',
      title: 'Así va una reserva de curso',
      items: [
        { title: 'Elegir el curso o la clase', desc: 'Un curso de licencia, una clase de surf, un taller de cocina o una visita, cada uno con sus fechas, sus horarios y sus plazas.' },
        { title: 'Elegir la sesión', desc: 'El alumno ve las sesiones que usted ha abierto y cuántas plazas quedan. Un curso de varios días es una sola sesión con todos sus días.' },
        { title: 'Añadir lo que necesita', desc: 'Alquiler de equipo, materiales o un traslado, por persona o por reserva, con el total siempre a la vista.' },
        { title: 'Enviar los documentos', desc: 'Si el curso pide un documento de identidad o un certificado, el alumno lo sube al reservar, con un aviso de cuánto tiempo se guarda.' },
        { title: 'Señal o solicitud', desc: 'Una señal con tarjeta asegura la plaza, o la reserva queda como solicitud hasta que usted la revisa y la confirma.' },
      ],
    },
    {
      kind: 'cards',
      id: 'handles',
      title: 'Lo que Likwiid Direct resuelve para una escuela',
      items: [
        { title: 'Plazas por sesión', desc: 'Cada clase, día de curso o salida tiene su número de plazas. El alumno ve cuántas quedan y se apunta a la lista de espera si está completo.' },
        { title: 'Cursos de varios días en una sola reserva', desc: 'Un curso de varios días es una única reserva con todas sus fechas, no clases sueltas reservadas una a una.' },
        { title: 'Una señal que asegura la plaza', desc: 'El alumno paga una señal con tarjeta en el momento en que se decide, en su propia cuenta de pagos. El resto se paga al llegar.' },
        { title: 'Documentos antes de la primera clase', desc: 'Cada curso indica los documentos que necesita. El alumno los sube al reservar, y usted marca cada uno como recibido o revisado en el panel.' },
        { title: 'Sesiones canceladas en crédito', desc: 'Usted cancela una sesión desde el panel y los alumnos apuntados reciben crédito para otra fecha, en lugar de devoluciones que perseguir una a una.' },
        { title: 'Un panel para la oficina', desc: 'Reservas para buscar y exportar, solicitudes para aceptar o rechazar, y un calendario en el que bloquea fechas con un clic.' },
      ],
    },
    {
      kind: 'panel',
      id: 'limits',
      title: 'Lo que no hace por usted',
      paragraphs: [
        'Likwiid Direct recoge la reserva, la señal y los documentos. No comprueba un documento ni un certificado en ningún registro oficial, ni decide quién está preparado para un curso. Le pone delante lo que ha enviado el alumno antes del día.',
        'Algunas escuelas necesitan algo más que una reserva. La página de la escuela de Valencia rellena además el formulario oficial de la licencia con los datos de cada reserva, y eso se hizo para esa escuela. Si la suya necesita algo parecido, pregúntenos y le diremos por escrito qué supone y cuánto cuesta.',
      ],
    },
  ],
  faqTitle: 'Lo que nos preguntan las escuelas',
  faq: [
    {
      q: '¿Sirve para una escuela que no es náutica?',
      a: 'Sí. Todo lo que se vende como una plaza en una sesión con fecha funciona igual: prácticas de autoescuela, cursos de surf o de vela, cursos de idiomas, talleres de cocina o de artesanía, visitas guiadas. Usted fija las sesiones, las plazas y el precio.',
    },
    {
      q: '¿Se puede reservar un curso de varios días?',
      a: 'Sí. Un curso se configura en sesiones que pueden durar varios días, y cada sesión es una única reserva con todas sus fechas y su propio número de plazas.',
    },
    {
      q: '¿El alumno necesita descargar una app o crear una cuenta?',
      a: 'No. El alumno reserva en su web, desde el navegador de cualquier móvil, solo con su nombre y sus datos de contacto. No hay ninguna cuenta que crear.',
    },
    {
      q: '¿Funciona en el idioma de mis alumnos?',
      a: 'Hoy los pasos de la reserva están en inglés, francés, español, portugués y polaco. Cada paso, cada texto y cada precio se muestran en el idioma que elige el alumno. ¿Necesita otro idioma? Pregúntenos y le diremos qué hace falta.',
    },
    {
      q: '¿Puedo mantener la web que ya tengo?',
      a: 'Sí. Likwiid Direct va en la web que ya tiene, y se lo instalamos nosotros. Si además necesita una web nueva, también la hacemos.',
    },
    {
      q: '¿Cuánto cuesta, y cobran comisión?',
      a: 'No hay comisión sobre ninguna reserva. Una página de reservas en la web que ya tiene cuesta de 300 a 600 €, una sola vez. Una web nueva completa con reservas cuesta de 900 a 1.700 €, una sola vez. O bien le alojamos la página nosotros por 15 € al mes, sin coste de alta.',
    },
  ],
  closingTitle: 'Cuéntenos cómo reserva hoy su escuela',
  closingBody:
    'Envíenos sus cursos, cuántas plazas tiene cada sesión y cómo reservan hoy sus alumnos. Le respondemos en 24 horas con cómo encajaría Likwiid Direct, y con lo que no haría.',
  directCrumb: 'Likwiid Direct',
  backToDirect: 'Todo lo que hace Likwiid Direct',
  breadcrumbLabel: 'Ruta de navegación',
}

export default es
