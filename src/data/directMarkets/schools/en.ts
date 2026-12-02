import type { DirectMarketContent } from '../types'

const en: DirectMarketContent = {
  market: 'schools',
  lang: 'en',
  docTitle: 'Booking System for Schools and Classes | Likwiid',
  description:
    'Course and class bookings on your own website: places per session, courses over several days and a card deposit that holds the seat. No commission.',
  crumb: 'Schools and classes',
  eyebrow: 'Likwiid Direct for schools and classes',
  h1: 'Course and class bookings for schools, with the seat paid before the day.',
  lead: 'Students pick a date and pay a deposit that holds their seat, on your own website. Every booking comes straight to you.',
  intro: [
    'A driving or boat licence school, a surf or language school, a cooking class, a guided tour: they all sell a place on a dated session, and most still take those bookings by phone, WhatsApp and email. Every seat costs a few messages to agree the date, take the details and ask for a deposit, and a session can still end up with an empty seat or one student too many.',
    'Likwiid Direct takes those bookings on the website you already have. Each session has its own number of places, students see how many are left, and a card deposit or a request holds the seat. The money goes into your own payment account, with no commission per booking.',
  ],
  demo: 'escuela-likwiid',
  ctaDemo: 'Try the school demo',
  ctaTalk: 'Ask a question',
  demoNote:
    'Escuela Likwiid is a fictional sailing school, in Spanish and English, with courses over several days, places per session and a documents step. It is a demo, not the real school below. Uploads stay in your browser and the checkout is simulated.',
  sections: [
    {
      kind: 'proof',
      id: 'proof',
      title: 'Live for a boat licence school in Valencia',
      body: 'Escuela Náutica de Valencia teaches the Licencia de Navegación, with practical sessions on its own boat and five seats per day. Since 15 October 2026 its students pick a course day, enter their details and pay a seat deposit by card, on the school\'s own domain and into its own Stripe account. The school manages its days and seats from its own panel, and adds the students who book by phone to the same list. We built that page for the school. Likwiid Direct is the same idea, ready for schools and classes like yours.',
      linkLabel: 'Read how the school\'s booking page works',
      to: '/work/escuela-nautica-valencia',
    },
    {
      kind: 'points',
      id: 'today',
      title: 'Where course bookings go wrong',
      items: [
        'Every seat takes a few WhatsApp messages or calls to agree a date, take the details and ask for a deposit.',
        'Two people get the last place on the same session, because the list lives between a notebook and a chat.',
        'A student says yes, never pays the deposit, and the seat stays empty.',
        'A course over several days is booked like a single class, and the dates drift apart in the messages.',
        'Booking platforms take a commission on every seat they sell.',
      ],
    },
    {
      kind: 'steps',
      id: 'flow',
      title: 'How a course booking goes',
      items: [
        { title: 'Choose the course or class', desc: 'A licence course, a surf lesson, a cooking class or a tour, each with its own dates, times and number of places.' },
        { title: 'Pick a session', desc: 'Students see the sessions you have opened and how many places are left. A course over several days is one session with every day in it.' },
        { title: 'Add what they need', desc: 'Equipment hire, materials or a transfer, priced per person or per booking, with the total always in view.' },
        { title: 'Send the documents', desc: 'When a course asks for an ID or a certificate, students upload it while booking, with a note on how long it is kept.' },
        { title: 'Deposit or request', desc: 'A card deposit holds the seat, or the booking waits as a request until you have checked it and confirmed.' },
      ],
    },
    {
      kind: 'cards',
      id: 'handles',
      title: 'What Likwiid Direct handles for a school',
      items: [
        { title: 'Places per session', desc: 'Each class, course day or departure has its own number of places. Students see how many are left and join a waitlist when it is full.' },
        { title: 'Courses over several days, booked once', desc: 'A course that runs over several days is one booking that holds every date, not separate classes booked one by one.' },
        { title: 'A deposit that holds the seat', desc: 'Students pay a card deposit at the moment they decide, into your own payment account. The balance stays payable on the day.' },
        { title: 'Documents before the first class', desc: 'Each course lists the documents it needs. Students upload them while booking, and you mark each one received or reviewed in your panel.' },
        { title: 'Cancelled sessions into credit', desc: 'Cancel a session from your panel and the students booked on it get credit for another date, instead of refunds you chase one by one.' },
        { title: 'A panel for the office', desc: 'Bookings to search and export, requests to approve or decline, and a calendar where you block dates with one click.' },
      ],
    },
    {
      kind: 'panel',
      id: 'limits',
      title: 'What it does not do for you',
      paragraphs: [
        'Likwiid Direct takes the booking, the deposit and the documents. It does not check an ID or a certificate against any official register, and it does not decide who is ready for a course. It puts what the student sent in front of you before the day.',
        'Some schools need more than a booking. The Valencia school\'s page also fills in the official licence form from each booking, which was built for that school. If yours needs something like it, ask, and we will tell you in writing what it takes and what it costs.',
      ],
    },
  ],
  faqTitle: 'Questions schools ask',
  faq: [
    {
      q: 'Does it work for a school that is not a boat school?',
      a: 'Yes. Anything sold as a place on a dated session works the same way: driving lessons, surf or sailing courses, language courses, cooking or craft classes, guided tours. You set the sessions, the places and the price.',
    },
    {
      q: 'Can students book a course that runs over several days?',
      a: 'Yes. A course is set up as sessions that can span several days, and each session is one booking with every date in it and its own number of places.',
    },
    {
      q: 'Do students need to download an app or create an account?',
      a: 'No. Students book on your website, in the browser of any phone, with just a name and contact details. There is no account to create.',
    },
    {
      q: 'Does it work in my students\' language?',
      a: 'Today the booking steps come in English, French, Spanish, Portuguese and Polish. Every step, every label and every price is shown in the language the student picks. Need another language? Ask and we will tell you what it takes.',
    },
    {
      q: 'Can we keep our current website?',
      a: 'Yes. Likwiid Direct goes on the website you already have, and we install it for you. If you need a new website as well, we can build that too.',
    },
    {
      q: 'What does it cost, and do you take a commission?',
      a: 'There is no commission on any booking. A booking page on the website you already have costs EUR 300 to 600, once. A complete new website with booking costs EUR 900 to 1,700, once. Or we host the page for you for EUR 15 a month, with no setup fee.',
    },
  ],
  closingTitle: 'Tell us how your school books today',
  closingBody:
    'Send us your courses, how many places each session has and how students book now. We reply within 24 hours with how Likwiid Direct would fit, and what it would not do.',
  directCrumb: 'Likwiid Direct',
  backToDirect: 'Everything Likwiid Direct does',
  breadcrumbLabel: 'Breadcrumb',
}

export default en
