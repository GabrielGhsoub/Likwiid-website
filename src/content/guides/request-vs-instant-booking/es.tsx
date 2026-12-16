import { GuideLayout } from '../../../components/guides/GuideLayout'
import { A, B, Ext, H2, Li, Note, P, Summary, Table, Ul } from '../../../components/guides/prose'

const RESPOND_URL = 'https://www.airbnb.es/help/article/28'

export default function Guide() {
  return (
    <GuideLayout
      slug="request-vs-instant-booking"
      lang="es"
      sources={[
        {
          label: 'Airbnb, Centro de ayuda: Responder a una solicitud de reserva de tu alojamiento (consultado en octubre de 2026)',
          href: RESPOND_URL,
        },
      ]}
    >
      <Summary>
        <Li>Con la solicitud de reserva usted revisa cada reserva antes de confirmarla. Con la reserva instantánea se confirma en el acto.</Li>
        <Li>La reserva instantánea le pide menos al huésped. La solicitud le pide más a usted: contestar rápido, siempre.</Li>
        <Li>Pocas habitaciones y acogida personal suelen ir mejor con solicitudes. Turnos fijos con aforo cerrado, con reserva instantánea.</Li>
        <Li>No tiene que elegir para siempre: muchos propietarios combinan las dos según fechas, antelación o tipo de reserva.</Li>
      </Summary>

      <H2>Qué significa cada modo para el huésped y para usted</H2>
      <P>
        Con la <B>solicitud de reserva</B>, el huésped elige fechas u horario, número de personas y extras, y le envía la
        solicitud. Todavía no hay nada confirmado. Usted la lee y acepta, propone otra fecha o la rechaza. Mientras tanto,
        el huésped espera su respuesta para cerrar sus planes.
      </P>
      <P>
        Con la <B>reserva instantánea</B>, el huésped ve lo que está libre, lo elige y la reserva queda confirmada al
        momento, normalmente con un pago o una señal en ese mismo paso. Usted se entera después. Su trabajo ya no es decidir
        reserva por reserva, sino fijar las reglas de antemano: qué fechas están abiertas, cuánta antelación necesita, qué
        condiciones aplica.
      </P>
      <P>
        Ninguno es mejor en general. Simplemente ponen el esfuerzo en sitios distintos: uno en el día a día, solicitud a
        solicitud; el otro en el calendario y las reglas, que se hacen una vez y bien.
      </P>

      <H2>Lo que gana y lo que pierde</H2>
      <P>
        Hoy casi todo el mundo está acostumbrado a reservar una habitación o una clase en un par de toques. Un formulario que
        acaba en "le contestaremos" es un paso atrás, y hay quien sigue buscando mientras espera. A cambio, la solicitud le
        da un control que la reserva instantánea no le da: sabe quién viene antes de comprometerse.
      </P>
      <Table
        caption="Comparativa de los dos modos"
        head={['', 'Solicitud de reserva', 'Reserva instantánea']}
        rows={[
          ['Para el huésped', 'Espera respuesta y puede seguir buscando', 'Certeza inmediata'],
          ['Control sobre quién reserva', 'Total: usted decide cada caso', 'A través de reglas fijadas antes'],
          ['Calendario', 'Se puede revisar a mano antes de confirmar', 'Tiene que estar bien siempre'],
          ['Su obligación', 'Contestar rápido a cada solicitud', 'Respetar toda reserva que el calendario admita'],
          ['Cuándo se paga', 'Después de que usted confirme', 'En el momento de reservar'],
        ]}
      />
      <P>
        El calendario es lo que más propietarios subestiman. Si su casa rural también está en plataformas y los calendarios
        se conectan mediante enlaces que se actualizan cada cierto tiempo, y no al instante, la reserva instantánea puede
        dejar que dos huéspedes se queden la misma noche en el hueco entre actualizaciones. Con solicitudes, lo detecta
        antes de decir que sí.
      </P>
      <P>
        El momento del pago también cuenta. Con la reserva instantánea el huésped pone dinero al reservar, lo que filtra a
        los que solo miran. Con la solicitud no se paga nada hasta que usted confirma, así que necesita un siguiente paso claro
        para el pago; si no, un huésped ya aceptado todavía puede echarse atrás.
      </P>

      <H2>Cuándo encaja la solicitud de reserva</H2>
      <P>
        Piense en una casa rural en Asturias con cuatro habitaciones, donde la dueña recibe en persona a cada huésped y solo
        puede hacer la entrada a ciertas horas. Dos habitaciones comparten baño, la casa no está pensada para niños pequeños
        y prefiere hablar antes con quien se queda una semana o más. Aquí la solicitud tiene todo el sentido: cada reserva es
        una conversación, y una reserva equivocada cuesta más que una reserva lenta.
      </P>
      <Ul>
        <Li>Pocas unidades, donde un solo error pesa mucho.</Li>
        <Li>Llegadas que hay que coordinar: entrega de llaves, llegada tarde, pista de montaña o barco.</Li>
        <Li>Grupos, mascotas, celebraciones o estancias largas que conviene ver antes de aceptar.</Li>
        <Li>Un calendario compartido con otros canales que todavía no puede mantener perfectamente al día.</Li>
        <Li>Propuestas a medida: visitas privadas, menús especiales, paquetes de varios días.</Li>
      </Ul>

      <H2>Cuándo encaja la reserva instantánea</H2>
      <P>
        Ahora piense en un club de pádel con cuatro pistas y turnos de hora y media, o en un estudio de yoga con doce
        esterillas por clase. Cada turno es el mismo producto, el aforo es fijo y nadie necesita pasar un filtro para jugar
        un partido o apuntarse a una clase. Hacer esperar una respuesta a quien quiere pista a las ocho de la tarde solo añade
        fricción, y el turno puede quedarse vacío mientras la solicitud duerme en el móvil.
      </P>
      <Ul>
        <Li>Productos estándar: el mismo tipo de habitación, la misma clase, la misma duración.</Li>
        <Li>Un aforo fijo que el sistema cuenta por usted.</Li>
        <Li>Poca antelación: gente que reserva para esta noche o mañana por la mañana.</Li>
        <Li>Un calendario que vive en un solo sitio, para que lo que aparece libre esté libre de verdad.</Li>
        <Li>Condiciones claras que pueda aplicar sin negociar cada caso.</Li>
      </Ul>

      <H2>Fórmulas mixtas</H2>
      <P>Muchos negocios acaban en un punto intermedio. Algunas combinaciones habituales:</P>
      <Ul>
        <Li>
          <B>Instantánea para unas cosas, solicitud para otras.</B> Las dobles se reservan al momento, la suite familiar o
          la casa entera pasa por solicitud. Las clases de grupo son instantáneas, las particulares van por solicitud.
        </Li>
        <Li>
          <B>Según antelación o temporada.</B> Las reservas con tiempo son instantáneas, las de última hora van por
          solicitud porque necesita saber si podrá estar. O al revés en temporada alta, cuando quiere llenar cada hueco
          cuanto antes.
        </Li>
        <Li>
          <B>Solicitud con plazo de respuesta.</B> Mantiene las solicitudes, pero dice en la página cuándo tendrá noticias
          el huésped, por ejemplo en pocas horas durante el día. Una promesa clara le quita casi toda la incomodidad a la
          espera.
        </Li>
        <Li>
          <B>Instantánea con señal.</B> Confirma al momento, pero cobra una parte del total con tarjeta para que la
          reserva tenga compromiso. Nuestra guía sobre{' '}
          <A to="/es/guides/direct-booking-deposits/">cómo cobrar una señal en las reservas directas</A> explica cómo fijar
          el porcentaje y redactar las condiciones.
        </Li>
        <Li>
          <B>Lista de espera cuando se llena.</B> En clases y pistas, un turno completo no tiene por qué cerrar la
          conversación. La lista de espera recoge a quien se quedaría la plaza si alguien se da de baja.
        </Li>
      </Ul>

      <H2>Contestar solicitudes: rapidez y saber decir que no</H2>
      <P>
        Si elige solicitudes, la rapidez de su respuesta es parte de lo que vende. Un huésped que recibe respuesta en una
        hora se siente atendido; uno que no sabe nada hasta el día siguiente puede haber reservado ya en otro sitio. Como
        referencia, una de las grandes plataformas de alojamiento da a los anfitriones{' '}
        <Ext href={RESPOND_URL}>24 horas para aceptar o rechazar una solicitud</Ext>, y pasado ese plazo la solicitud
        caduca, a octubre de 2026. En su propia web nadie le impone plazos, así que fije el suyo y dígalo en la página.
      </P>
      <P>
        Rechazar también es parte del trabajo. Diga que no pronto, explique el motivo en una frase cuando pueda y ofrezca una
        alternativa si la tiene: otras fechas, otra habitación, un alojamiento conocido de la zona. Un no claro hoy es más
        amable que un quizás vago mañana.
      </P>
      <Note title="Ejemplo de respuesta para rechazar">
        <p>
          Gracias por su solicitud del 12 al 15 de mayo. Por desgracia no podemos alojar a un grupo de seis personas esas
          fechas, porque nuestra habitación más grande es para cuatro. Sí tenemos dos habitaciones libres a partir del 19 de
          mayo, por si sus fechas son flexibles. En cualquier caso, ojalá podamos recibirle en otra ocasión.
        </p>
      </Note>
      <P>
        Tenga preparadas unas cuantas respuestas así para adaptarlas: aceptar, proponer otra fecha, rechazar. Lo que eran diez
        minutos pasan a ser dos, y contestar rápido se vuelve realista incluso en un día lleno.
      </P>

      <H2>Cómo funciona en Likwiid Direct</H2>
      <P>
        <A to="/es/direct/">Likwiid Direct</A> ofrece los dos modos, y usted cambia de uno a otro desde el panel de propietario.
        En modo solicitud, el huésped elige fechas, número de personas y extras, ve un total estimado y envía la solicitud;
        no se reserva ni se cobra nada hasta que usted confirma, propone otra fecha o rechaza desde el panel. En reserva
        instantánea, el huésped paga con tarjeta una señal, un porcentaje del total, que va directamente a su cuenta de pagos, no a la nuestra, y ve la
        señal y el resto a pagar a la llegada antes de pagar.
      </P>
      <P>
        Para actividades, cada turno tiene un aforo, el huésped ve cuántas plazas quedan y se abre una lista de espera cuando
        el turno se llena. Reglas como la estancia mínima y la antelación necesaria se aplican en los dos modos, y sus
        condiciones de cancelación y pago aparecen en el último paso: nadie puede reservar ni enviar una solicitud sin marcar
        que las ha leído.
      </P>
    </GuideLayout>
  )
}
