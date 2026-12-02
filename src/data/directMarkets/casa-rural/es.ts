import type { DirectMarketContent } from '../types'

const es: DirectMarketContent = {
  market: 'casa-rural',
  lang: 'es',
  docTitle: 'Motor de reservas para casas rurales, sin comisiones | Likwiid',
  description:
    'Motor de reservas sin comisiones en la web de su casa rural: alquiler completo o por habitaciones, señal o solicitud, estancia mínima y calendario sincronizado.',
  crumb: 'Casas rurales',
  eyebrow: 'Likwiid Direct para casas rurales',
  h1: 'Un motor de reservas para su casa rural, completa o por habitaciones.',
  lead: 'El huésped elige las fechas y paga la señal con tarjeta en la propia web de la casa. Sin comisión por reserva.',
  intro: [
    'En una casa rural, buena parte de las reservas empieza con una llamada o un WhatsApp: si está libre el puente, cuántos caben, si se admiten perros, cuánto es la señal. Luego llega la transferencia, que hay que cuadrar con el banco, y la fecha que hay que cerrar a mano en cada portal.',
    'Likwiid Direct lleva todo eso a la web de su casa. El huésped ve qué fechas están libres, elige la casa completa o una habitación, añade los extras y paga la señal con tarjeta o le envía una solicitud. Sin comisión por reserva y sin intermediarios entre usted y quien vuelve cada año.',
  ],
  demo: 'quinta-likwiid',
  ctaDemo: 'Pruebe la demo en vivo',
  ctaTalk: 'Haga una pregunta',
  demoNote:
    'Quinta Likwiid es una casa rural ficticia en el valle del Duero. Existe para que pueda recorrer el motor exacto que construiríamos para usted. El pago es simulado y no se cobra nada.',
  sections: [
    {
      kind: 'steps',
      id: 'flow',
      title: 'Así va una reserva en una casa rural',
      items: [
        { title: 'Fechas y alojamiento', desc: 'El huésped elige las fechas y la casa completa o una habitación. Solo ve lo que está libre y cumple sus normas.' },
        { title: 'Extras', desc: 'Desayuno, leña para la chimenea o una cesta de productos de la zona, por persona, por noche o por estancia.' },
        { title: 'Datos y condiciones', desc: 'Nombre y contacto, sin crear cuenta, y sus condiciones de cancelación aceptadas antes de seguir.' },
        { title: 'Señal o solicitud', desc: 'Una señal con tarjeta confirma la estancia y el resto se paga a la llegada. En modo solicitud no se reserva nada hasta que usted confirma.' },
      ],
    },
    {
      kind: 'cards',
      id: 'handles',
      title: 'Lo que el motor de reservas resuelve para una casa rural',
      items: [
        { title: 'Completa o por habitaciones', desc: 'Si alquila la casa entera, es una sola unidad con su capacidad. Si alquila por habitaciones, cada una tiene su calendario, su precio y su número de plazas.' },
        { title: 'Puentes y temporadas', desc: 'Un precio por noche para el puente de diciembre y otro para noviembre, una estancia mínima, días libres entre reservas y los periodos en que cierra.' },
        { title: 'Señal con tarjeta', desc: 'La misma señal que hoy pide por transferencia, cobrada en el momento en que el huésped se decide, sin justificantes que cuadrar.' },
        { title: 'Calendario sincronizado', desc: 'Recoge las fechas ocupadas de cualquier portal que deje compartir su calendario y les envía las suyas. No es instantáneo, y el calendario muestra cuándo se sincronizó por última vez.' },
        { title: 'Modo solicitud', desc: 'Para quien prefiere hablar antes con cada grupo: la solicitud llega con fechas, personas y extras, y usted confirma, propone otra fecha o la rechaza.' },
        { title: 'Sus normas, aceptadas antes', desc: 'Mascotas, horarios de entrada y condiciones de cancelación en el último paso, y nadie reserva sin marcar que las ha leído.' },
      ],
    },
    {
      kind: 'panel',
      id: 'local',
      title: 'Lo que pide la normativa, y dónde ayuda la web',
      paragraphs: [
        'Cada comunidad autónoma regula y registra sus alojamientos rurales, y en muchas el número de registro tiene que figurar en la publicidad, también en su propia web. Cuando instalamos el motor, comprobamos que el número se ve en las páginas donde se reserva.',
        'Los alojamientos de turismo rural también tienen que comunicar los datos de los viajeros y de la reserva a través de SES.HOSPEDAJES, o a la policía autonómica en Cataluña y el País Vasco. Likwiid Direct guarda el nombre y el contacto de cada reserva, pero no hace esa comunicación por usted.',
      ],
      note: 'Esto es un resumen, no asesoramiento jurídico. Las normas cambian y varían de una comunidad a otra: confírmelo con el registro de turismo de su comunidad autónoma.',
    },
    {
      kind: 'proof',
      id: 'proof',
      title: 'Una página de reservas que ya recibe reservas reales',
      body: 'Nuestra primera página de reservas en funcionamiento es la que hicimos para la Escuela Náutica de Valencia. Los alumnos reservan y pagan en la web de la propia escuela. Likwiid Direct es la misma idea preparada para alojamientos, y todavía no tiene ningún alojamiento como cliente de pago.',
      linkLabel: 'Leer cómo funciona la página de reservas de la escuela',
      to: '/work/escuela-nautica-valencia',
    },
  ],
  faqTitle: 'Lo que preguntan los propietarios de casas rurales',
  faq: [
    {
      q: '¿Sirve si alquilo la casa completa?',
      a: 'Sí. La casa entera es una sola unidad con su capacidad máxima, su precio por noche y sus temporadas. Si un día pasa a alquilar por habitaciones, cada habitación se convierte en su propia unidad.',
    },
    {
      q: '¿Puedo seguir en los portales donde me anuncio?',
      a: 'Sí. Likwiid Direct recoge las fechas ocupadas en los portales y les envía las suyas, para que una reserva directa cierre la fecha en los demás. Como la sincronización no es instantánea, puede dejar días libres de margen.',
    },
    {
      q: '¿Cómo cobro la señal?',
      a: 'Con tarjeta, en su propia cuenta de pagos, en el momento de reservar. El resto se paga a la llegada, como ahora. Si prefiere no cobrar nada por internet, use el modo solicitud.',
    },
    {
      q: '¿Cuánto cuesta, y cobran comisión?',
      a: 'No hay comisión sobre ninguna reserva. Una página de reservas en la web que ya tiene cuesta de 300 a 600 €, una sola vez. Una web nueva completa con reservas cuesta de 900 a 1.700 €, una sola vez. O bien le alojamos la página nosotros por 15 € al mes, sin coste de alta.',
    },
  ],
  closingTitle: 'Cuéntenos cómo es su casa rural',
  closingBody:
    'Si la alquila completa o por habitaciones, dónde se anuncia hoy y cómo cobra la señal. Le respondemos en 24 horas con cómo encajaría Likwiid Direct, y con lo que no haría.',
  directCrumb: 'Likwiid Direct',
  backToDirect: 'Todo lo que hace Likwiid Direct',
  breadcrumbLabel: 'Ruta de navegación',
}

export default es
