import type { Project } from '../types'
import { projectEnrichment } from './projectEnrichment'

// Visible copy lives here and stays plain: what it is, who it is for, what changed.
// Framework and version names belong in techStack (short names, no versions) and in
// projectEnrichment.ts (architecture, highlights), which render inside the collapsed
// "Technical details" section.

const projectCatalog: Project[] = [
  {
    id: 'parallel',
    status: 'live',
    slug: 'parallel',
    title: 'Parallel Ski App',
    subtitle: 'A ski and snowboard companion for Lebanon, with snow forecasts and a live map of your friends',
    client: 'Parallel Inc',
    category: 'Mobile',
    year: '2026',
    oneLiner: "A ski and snowboard app for Lebanon's six resorts, with a live squad map and snow forecasts.",
    description:
      "Parallel brings Lebanon's six ski resorts into one app: Mzaar, Cedars, Laqlouq, Faqra, Zaarour and Qanat Bakish. Riders get a forecast for each mountain, 3D resort maps, a live map of their friends and a direct line to instructors and schools, in Arabic, English and French. Gabriel Ghoussoub leads the engineering for Parallel Inc.",
    challenge:
      'A day on the slopes means knowing the weather on that mountain, finding your friends across a resort and reaching an instructor. The app has to draw live positions on a 3D map on ordinary phones, keep working on a weak mobile signal and leave enough battery for the drive home.',
    approach:
      'We built one app for iOS and Android, with its own server, admin dashboard and public website, so a change reaches all of them quickly. The map draws pistes, lifts and each friend as a skier over the terrain. Sharing stays in the rider\'s hands: your squad sees you only after you check in, only at a ski resort, and each check-in ends by itself after 8 hours.',
    results:
      'Parallel went live on the App Store and Google Play in December 2026, for the 2026 to 2027 ski season, and its website is live too. On a Galaxy S10+, opening the app now takes 1.3 seconds instead of 2.4, and a phone at rest asks for no GPS at all, where it used to run GPS for 19 minutes an hour.',
    techStack: ['React Native', 'Expo', 'TypeScript', 'NestJS', 'PostgreSQL', 'PostGIS', 'Redis', 'MapLibre', 'three.js', 'TanStack Query', 'Zustand', 'i18next'],
    images: [
      '/images/projects/parallel/home.webp',
      '/images/projects/parallel/map.webp',
      '/images/projects/parallel/squad.webp',
      '/images/projects/parallel/forecast.webp',
      '/images/projects/parallel/ski-day.webp',
    ],
    previewImage: '/images/projects/parallel/map.webp',
    previewAlt: 'Parallel map of Mzaar with pistes, lifts and three friends drawn as skiers',
    featured: true,
    platform: 'mobile',
    liveUrl: 'https://parallel-leb.com',
    liveLabel: 'parallel-leb.com',
    iosUrl: 'https://apps.apple.com/app/parallel-ski-lebanon/id6824568000',
    androidUrl: 'https://play.google.com/store/apps/details?id=com.parallelski.app',
  },
  {
    id: 'padel-booking',
    status: 'live',
    slug: 'padel-booking',
    title: 'Padel Booking Platform',
    subtitle: 'Court booking, matchmaking and leagues for padel players in Lebanon',
    client: 'Padel Inc',
    category: 'Mobile',
    year: '2025',
    oneLiner: 'A booking and league app for padel players and clubs in Lebanon.',
    description:
      'Padel Lebanon lets players book courts, find matches at their level and play in organized leagues. It is live on the App Store and Google Play, with a web portal for league organizers.',
    challenge:
      'Padel in Lebanon ran on WhatsApp groups and spreadsheets. Players had no easy way to see free courts, find partners at their level or follow a league.',
    approach:
      'We designed one mobile app for players and a web portal for organizers, both working from the same data. The app keeps working on weak connections, which matters in Lebanon.',
    results:
      'The app is live on both stores in English, Arabic and French. Players book, match and compete in one place, and organizers run each league week in a few clicks.',
    businessResult:
      'Padel Inc moved court booking and league play out of WhatsApp groups and into its own app, published on both app stores.',
    techStack: ['React Native', 'Expo', 'TypeScript', 'NestJS', 'TanStack Query', 'Zustand', 'NativeWind', 'i18next', 'Sentry', 'React', 'Radix UI', 'Tailwind CSS', 'PostgreSQL'],
    images: [
      '/images/projects/padel/league.webp',
      '/images/projects/padel/play.webp',
    ],
    video: {
      src: '/images/projects/padel/demo.mp4',
      poster: '/images/projects/padel/demo-poster.webp',
      width: 720,
      height: 1566,
      seconds: 39,
      demoData: true,
    },
    previewImage: '/images/projects/padel/league.webp',
    previewAlt: 'Padel Lebanon app showing a league with standings and players',
    companion: {
      title: 'The admin portal',
      summary:
        'League organizers use a web portal to create leagues, manage players and staff, and open or close weekly check-in. Pairings, scores and standings update automatically, so nobody edits the database by hand.',
      platform: 'web',
      images: [
        '/images/projects/padel-admin/leagues.webp',
        '/images/projects/padel-admin/league-detail.webp',
        '/images/projects/padel-admin/standings.webp',
        '/images/projects/padel-admin/users.webp',
        '/images/projects/padel-admin/settings.webp',
      ],
    },
    featured: true,
    platform: 'mobile',
    liveUrl: 'https://apps.apple.com/lb/app/padel-lebanon/id6759597948',
    androidUrl: 'https://play.google.com/store/apps/details?id=com.padellebanon.app',
  },
  {
    id: 'escuela-nautica-valencia',
    status: 'live',
    slug: 'escuela-nautica-valencia',
    title: 'Boat Licence School Booking System',
    headline: 'Booking system for a boat licence school in Valencia',
    heroImage: '/images/projects/escuela-nautica/phone-top.webp',
    subtitle: 'Online booking and seat deposits for a boat licence school in Valencia',
    client: 'Escuela Náutica de Valencia',
    category: 'Enterprise',
    year: '2026',
    oneLiner: 'A booking page where students pick a course day and pay a seat deposit online.',
    description:
      "Escuela Náutica de Valencia teaches the Licencia de Navegación, with practical sessions on the school's own boat and five seats per day. Students now pick a day, enter their details and pay a deposit to hold their seat, on a page under the school's own domain.",
    challenge:
      'Each course day has five seats on the boat. The school wanted students to choose a day and secure a seat online, under its own domain and its own Stripe account, on the hosting it already had.',
    approach:
      'We built a booking page in three steps: pick a day, enter your details, pay the deposit by card. A seat is held for 30 minutes while the student pays and released if the payment does not go through. The main school website stays as it is.',
    results:
      'The page went live with real payments on 15 October 2026, and the school has run its real course days in it since then. It is in Spanish with an English toggle. Each payment sends the student a receipt and the school a notice, students get a reminder email the day before, and the school manages days and seats from its own panel.',
    businessResult:
      'Escuela Náutica de Valencia now takes course bookings and seat deposits online, on its own domain and its own Stripe account.',
    techStack: ['React', 'Vite', 'PHP', 'SQLite', 'Stripe Checkout'],
    images: [
      '/images/projects/escuela-nautica/booking.webp',
      '/images/projects/escuela-nautica/calendar.webp',
      '/images/projects/escuela-nautica/details.webp',
      '/images/projects/escuela-nautica/phone.webp',
    ],
    previewAlt: 'Escuela Náutica de Valencia booking page for the Licencia de Navegación course',
    companion: {
      title: 'The school panel',
      summary:
        "Behind a password, the school sees the bookings for each day and adds by hand the students who booked by phone, so the seats sold outside the web are counted too. It prints or exports one day's list, cancels a whole day and tells the students, and refunds a payment from the panel. The official licence form is filled in from the booking as a PDF. ID numbers are deleted 30 days after the course.",
      platform: 'web',
      images: ['/images/projects/escuela-nautica-panel/login.webp'],
    },
    featured: true,
    platform: 'web',
    liveUrl: 'https://reservas.escuelanauticadevalencia.es/',
    liveLabel: 'Live Site',
    forOwners: true,
    secondQuote: {
      originalLang: 'es',
      name: 'Dani',
      role: 'Escuela Náutica de Valencia',
      text: {
        es: 'Solo tengo palabras de agradecimiento a tu trabajo, me gusta mucho y es muy facil trabajar contigo',
        en: 'I only have words of thanks for your work. I like it a lot and it is very easy to work with you',
        pt: 'Só tenho palavras de agradecimento pelo teu trabalho, gosto muito e é muito fácil trabalhar contigo',
        it: 'Ho solo parole di ringraziamento per il tuo lavoro, mi piace molto ed è molto facile lavorare con te',
        fr: "Je n'ai que des mots de remerciement pour ton travail, il me plaît beaucoup et c'est très facile de travailler avec toi",
      },
    },
    quote: {
      originalLang: 'es',
      name: 'Dani',
      role: 'Escuela Náutica de Valencia',
      text: {
        es: 'les explicaría que me has diseñado una herramienta teniendo en cuenta todas las necesidades concretas que tengo haciéndome más fácil la gestión de mis alumnos y ahorrándome mucho tiempo delante del ordenador y no navegando que es de lo que se trata mi escuela. También le diría que has entendido perfectamente mis demandas y has sabido darles forma de una manera muy práctica.',
        en: 'I would tell them that you designed a tool for me around all the specific needs I have, which makes managing my students easier and saves me a lot of time in front of the computer instead of sailing, which is what my school is about. I would also say that you understood my requests perfectly and gave them shape in a very practical way.',
        pt: 'explicar-lhes-ia que me desenhaste uma ferramenta tendo em conta todas as necessidades concretas que tenho, tornando-me mais fácil a gestão dos meus alunos e poupando-me muito tempo à frente do computador e não a navegar, que é do que trata a minha escola. Também lhes diria que entendeste perfeitamente os meus pedidos e soubeste dar-lhes forma de uma maneira muito prática.',
        it: 'spiegherei loro che mi hai progettato uno strumento tenendo conto di tutte le esigenze concrete che ho, rendendomi più facile la gestione dei miei allievi e facendomi risparmiare molto tempo davanti al computer e non a navigare, che è ciò di cui si occupa la mia scuola. Direi anche che hai capito perfettamente le mie richieste e hai saputo dar loro forma in un modo molto pratico.',
        fr: "je leur expliquerais que tu m'as conçu un outil en tenant compte de tous les besoins concrets que j'ai, ce qui me facilite la gestion de mes élèves et m'épargne beaucoup de temps devant l'ordinateur au lieu de naviguer, ce qui est la raison d'être de mon école. Je leur dirais aussi que tu as parfaitement compris mes demandes et que tu as su leur donner forme d'une manière très pratique.",
      },
    },
  },
  {
    id: 'gcg-website',
    status: 'live',
    slug: 'gcg-website',
    title: 'GCG Website',
    subtitle: 'A living lab notebook for a science education and research firm from Beirut',
    client: 'GCG',
    category: 'Enterprise',
    year: '2026',
    oneLiner: 'A website for a science education and research firm, where every page opens on a moving science drawing and still loads in about a second.',
    description:
      'Ghoussoub Consulting Group (GCG) tutors students, brings virtual reality into classrooms, runs an Excellency Program for final-year students and turns research into working solutions. In December 2026 we rebuilt its website from scratch as a living lab notebook: every page opens on an animated science drawing, with a band of famous equations and eight discoveries hidden for curious visitors.',
    challenge:
      'GCG wanted a site that feels like science, not like a brochure. Moving drawings on every page usually make a site slow and tiring to use, and the firm also wanted a contact form that does not hand its messages to an outside service.',
    approach:
      "We drew each animation in code and moved the drawing work to a background thread, so the page itself stays free. Every page is prepared as plain HTML when the site is built, so the content shows before any script runs. The contact form delivers straight to GCG's own inbox, with spam protection built in.",
    results:
      'The site is live at gcginnovate.com with eight pages and light and dark themes. In our own tests in Chrome, the home page shows its content in about 1.2 seconds, weighs about 300 KB, and nothing jumps while it loads. With the drawings in the background, the idle work of the page dropped from 150 to 300 ms every 3 seconds to under 10 ms.',
    businessResult:
      'GCG has a website that shows what it does, science made visible, and a contact form that brings every message straight to its own inbox.',
    techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'React Router', 'Framer Motion', 'Web Workers', 'GitHub Actions', 'GitHub Pages'],
    images: [
      '/images/projects/gcg/home.webp',
      '/images/projects/gcg/vr.webp',
      '/images/projects/gcg/contact-form.webp',
      '/images/projects/gcg/dark-home.webp',
    ],
    previewAlt: 'GCG website home page, with an animated atom beside the headline',
    featured: true,
    platform: 'web',
    liveUrl: 'https://gcginnovate.com/',
    liveLabel: 'Live Site',
  },
  {
    id: 'rag-regulation',
    status: 'shipped',
    slug: 'rag-regulation',
    title: 'EU Regulation Q&A',
    subtitle: 'Cited answers from the official texts of five EU acts, in English and German',
    client: 'Likwiid',
    category: 'AI',
    year: '2026',
    oneLiner: 'Ask a question about EU insurance, finance or data rules and get an answer that cites the exact article and paragraph.',
    description:
      'A question answering system over five EU acts from EUR-Lex: the Insurance Distribution Directive, Solvency II, the GDPR, DORA and the AI Act, in English and German. Every statement in an answer links to the article and paragraph it comes from, and the system declines when the texts do not cover the question.',
    challenge:
      'Legal text is long, cross referenced and written in more than one language. A general chatbot answers confidently even when it is wrong, and gives no way to check where an answer came from.',
    approach:
      'We split each act into article and paragraph passages, searched them two ways at once (meaning and exact words), reranked the best matches with a second model, and let Claude answer only from those passages, citing each one. Embeddings and reranking run locally with open models.',
    results:
      'On a set of 68 test questions in both languages, the right article was in the top five results for 98.3% of answerable questions, answers scored 0.996 for faithfulness to their sources, and all 8 questions outside the texts were declined. The code is open source under the MIT licence.',
    techStack: ['Java', 'Spring Boot', 'Spring AI', 'PostgreSQL', 'pgvector', 'React', 'Docker'],
    images: ['/images/projects/rag-regulation/answer.webp', '/images/projects/rag-regulation/german.webp'],
    previewImage: '/images/projects/rag-regulation/answer.webp',
    previewAlt: 'EU Regulation Q&A answering a GDPR question with citations to Article 33',
    featured: false,
    platform: 'web',
    liveUrl: 'https://github.com/likwiid/rag-regulation',
    liveLabel: 'Source on GitHub',
  },
  {
    id: 'voxflow',
    status: 'shipped',
    slug: 'voxflow',
    title: 'VoxFlow',
    subtitle: 'A daily voice practice app that works fully offline',
    client: 'Likwiid',
    category: 'Mobile',
    year: '2026',
    oneLiner: 'A private, offline app that guides people through 10 minutes of daily voice practice.',
    description:
      'VoxFlow puts the timer, instructions, recorder and reading material for voice recovery into one calm 10 minute routine. It needs no account and keeps every recording on the phone.',
    challenge:
      'People doing voice exercises had to juggle a timer, notes, a recorder and articles. Most apps also add streak pressure and cloud accounts, which this audience does not want.',
    approach:
      'We built one guided routine that tells the user what to do at each moment. Recordings stay private, and users can play an early recording next to a recent one to hear their progress.',
    results:
      'A finished Android app with onboarding, guided sessions, a recordings library, side by side comparison, a progress calendar and a short learning library. It works with no internet connection.',
    techStack: ['React Native', 'Expo', 'TypeScript', 'Expo Router', 'expo-audio', 'AsyncStorage', 'react-native-svg'],
    images: [
      '/images/projects/voxflow/practice.webp',
      '/images/projects/voxflow/session.webp',
      '/images/projects/voxflow/progress.webp',
      '/images/projects/voxflow/compare.webp',
    ],
    previewAlt: 'VoxFlow daily practice screen',
    featured: true,
    platform: 'mobile',
  },
  {
    id: 'basemile',
    status: 'live',
    slug: 'basemile',
    title: 'BaseMile',
    subtitle: 'A free, open source running coach that guides each run by heart rate',
    client: 'Likwiid',
    category: 'Mobile',
    year: '2026',
    oneLiner: 'A free, open source heart rate running coach that runs entirely on the phone.',
    description:
      "BaseMile is a running coach for the cardio days of the Foundational Fitness week from Andrew Huberman's book Protocols. It pairs with a Bluetooth chest strap, speaks cues with the phone's own voice and turns each run into clear trends. It is an independent project, not affiliated with or endorsed by Andrew Huberman or Huberman Lab.",
    challenge:
      'Most fitness apps want an account, a subscription and the cloud. A heart rate coach also has to keep talking with the phone in a pocket, the screen off and no signal.',
    approach:
      'We built three run types: Long runs in Zone 2 under a MAF ceiling, Medium runs at 75 to 85% of max heart rate, and Brief runs as 30/60 repeats or a 4x4. Everything runs on the phone, with no account, no server, no sync and no AI.',
    results:
      'Released as open source on 18 October 2026 under the GPL-3.0, with a signed Android APK on GitHub. Since 31 October 2026 it is also free on the App Store for iPhone.',
    techStack: ['React Native', 'Expo', 'TypeScript', 'Zustand', 'SQLite', 'Bluetooth LE', 'MapLibre', 'Vitest'],
    images: [
      '/images/projects/basemile/ios-live-run.webp',
      '/images/projects/basemile/ios-voice-mode.webp',
      '/images/projects/basemile/ios-run-detail.webp',
      '/images/projects/basemile/ios-trends.webp',
      '/images/projects/basemile/ios-run-picker.webp',
    ],
    previewImage: '/images/projects/basemile/ios-live-run.webp',
    previewAlt: 'BaseMile live run screen with the heart rate in Zone 2 and the coach on',
    video: {
      src: '/images/projects/basemile/demo.mp4',
      poster: '/images/projects/basemile/demo-poster.webp',
      width: 720,
      height: 1566,
      seconds: 39,
      simulator: true,
      replay: true,
      hardCuts: true,
    },
    featured: false,
    platform: 'mobile',
    liveUrl: 'https://github.com/likwiid/basemile',
    liveLabel: 'Source on GitHub',
    iosUrl: 'https://apps.apple.com/app/basemile/id6824560584',
    androidUrl: 'https://github.com/likwiid/basemile/releases/latest',
    androidLabel: 'Android APK',
    openSource: { name: 'BaseMile', anchor: 'basemile' },
  },
  {
    id: 'plateclimb',
    status: 'live',
    slug: 'plateclimb',
    title: 'PlateClimb',
    subtitle: 'A free, open source workout app for the 12 week Foundational Fitness program',
    client: 'Likwiid',
    category: 'Mobile',
    year: '2026',
    oneLiner: 'A free, open source workout app that runs one 12 week program, fully offline.',
    description:
      'PlateClimb ships one program, Foundational Fitness, over 12 weeks. Each week has three lifting days, three cardio days and a rest and mobility day, following the structure Andrew Huberman describes in Protocols. It is an independent project, not affiliated with or endorsed by Andrew Huberman or Huberman Lab.',
    challenge:
      'Most fitness apps want an account, a subscription and the cloud, then leave you to build the program yourself. Following a set plan in the gym should take a few taps and no signal.',
    approach:
      'We put the whole program in the app as local data. Block 1, weeks 1 to 6, is heavier. Block 2, weeks 7 to 11, uses higher reps. Week 12 is off. Every lift comes with sets, a rep range, an RPE target, rest and a starting weight.',
    results:
      'Released as open source on 18 October 2026 under the GPL-3.0, with a signed Android APK on GitHub. Since 2 November 2026 it is also free on the App Store for iPhone.',
    techStack: ['React Native', 'Expo', 'TypeScript', 'SQLite'],
    images: [
      '/images/projects/plateclimb/ios-week.webp',
      '/images/projects/plateclimb/ios-day.webp',
      '/images/projects/plateclimb/ios-set.webp',
      '/images/projects/plateclimb/ios-rest.webp',
      '/images/projects/plateclimb/summary.webp',
      '/images/projects/plateclimb/exercise.webp',
    ],
    previewImage: '/images/projects/plateclimb/ios-day.webp',
    previewAlt: 'PlateClimb legs day with the sets, reps, weight and rest for each exercise',
    video: {
      src: '/images/projects/plateclimb/demo.mp4',
      poster: '/images/projects/plateclimb/demo-poster.webp',
      width: 720,
      height: 1566,
      seconds: 39,
      simulator: true,
      shortened: true,
    },
    featured: false,
    platform: 'mobile',
    liveUrl: 'https://github.com/likwiid/plateclimb',
    liveLabel: 'Source on GitHub',
    iosUrl: 'https://apps.apple.com/app/plateclimb/id6824561382',
    androidUrl: 'https://github.com/likwiid/plateclimb/releases/latest',
    androidLabel: 'Android APK',
    openSource: { name: 'PlateClimb', anchor: 'plateclimb' },
  },
  {
    id: 'woop',
    status: 'live',
    slug: 'woop',
    title: 'WOOP',
    subtitle: 'A calm Android planner for WOOP goal setting, with if-then plans and short check-ins',
    client: 'Likwiid',
    category: 'Mobile',
    year: '2026',
    oneLiner: 'A free, open source Android planner for WOOP goal setting that never goes online.',
    description:
      "WOOP walks you through the four steps of mental contrasting, Wish, Outcome, Obstacle and Plan, the method from Gabriele Oettingen's research that Andrew Huberman covers in Protocols. It turns each obstacle into an if-then plan and brings you back for short check-ins. It is an independent project, not affiliated with or endorsed by Gabriele Oettingen, WOOP My Life, Andrew Huberman or Huberman Lab.",
    challenge:
      'WOOP works best when you write it down and re-read it when motivation dips. Paper gets lost, and most productivity apps add streaks, scores and accounts that make a hard day worse. The plan has to stay in view without asking for attention.',
    approach:
      'We gave every step its own screen, with one question, autosave and examples on tap. Each obstacle gets its own if-then plan, the plan you focus on sits in a home screen widget, and reminders bring you back for a one minute check-in that tunes the plan when it did not work.',
    results:
      'Released as open source on 25 October 2026 under the GPL-3.0, with a signed Android APK on GitHub. The app has no internet permission, so nothing you write can leave the phone.',
    techStack: ['Kotlin', 'Jetpack Compose', 'Room', 'Glance'],
    images: [
      '/images/projects/woop/today.webp',
      '/images/projects/woop/plan.webp',
      '/images/projects/woop/check-in.webp',
      '/images/projects/woop/science.webp',
      '/images/projects/woop/widget.webp',
    ],
    previewImage: '/images/projects/woop/today.webp',
    previewAlt: 'WOOP Today screen with the wish in focus and its if-then plan',
    featured: false,
    platform: 'mobile',
    liveUrl: 'https://github.com/likwiid/woop',
    liveLabel: 'Source on GitHub',
    androidUrl: 'https://github.com/likwiid/woop/releases/latest',
    androidLabel: 'Android APK',
    openSource: { name: 'WOOP', anchor: 'woop' },
  },
  {
    id: 'breathebreak',
    status: 'shipped',
    slug: 'breathebreak',
    title: 'BreatheBreak',
    subtitle: 'Breathing reminders in the Mac menu bar for long screen days',
    client: 'Likwiid',
    category: 'Enterprise',
    year: '2026',
    oneLiner: 'A Mac menu bar app that reminds desk workers to take short breathing breaks.',
    description:
      'BreatheBreak sits in the Mac menu bar and prompts short breathing exercises during the workday. It stays quiet during calls, in Focus mode and outside working hours.',
    challenge:
      'Breathing apps only help if you use them in the middle of a task, but opening one breaks your focus. The reminders had to be there all day without getting in the way.',
    approach:
      'We built three levels of reminder, from a small icon pulse to a full screen exercise that appears only now and then. The schedule adapts to how often the user actually completes a session.',
    results:
      'A finished Mac app with a countdown, snooze, guided breathing exercises and a simple breath hold test with a 7 day trend. All data stays on the Mac.',
    techStack: ['Swift', 'SwiftUI', 'AppKit', 'SwiftData', 'Swift Charts', 'Combine', 'UserNotifications'],
    images: [
      '/images/projects/breathebreak/menubar.webp',
      '/images/projects/breathebreak/overlay.webp',
      '/images/projects/breathebreak/settings.webp',
      '/images/projects/breathebreak/flow.webp',
    ],
    previewAlt: 'BreatheBreak menu bar countdown',
    featured: false,
    platform: 'web',
    platformLabel: 'macOS · Menu bar',
  },
  {
    id: 'sems',
    status: 'pilot',
    slug: 'sems-energy-management',
    title: 'Likwiid Home',
    subtitle: 'Per circuit power and home control on one small hub, running in a pilot home in Lebanon',
    client: 'Likwiid',
    category: 'IoT',
    year: '2026',
    oneLiner: 'A small home hub that shows what each circuit draws and runs the curtains, air conditioning and TVs from inside the home.',
    description:
      'Lebanese homes move between grid power, a generator and power cuts every day. Likwiid Home is a small hub that sits in the home, reads every metered circuit, and controls curtains, air conditioning and TVs from a phone app or a wall screen.',
    challenge:
      'Grid power in Lebanon comes and goes, and the internet often goes with it. Control here has to keep working offline, the system has to recover on its own after a cut, and power has to show per circuit, not as one total for the house.',
    approach:
      'We built a hub on a Raspberry Pi with Home Assistant underneath. On top we wrote our own server, an Android app paired by QR code, and a 7 inch touch wall screen. The app and the screen talk to the hub over the home network, and the hub watches its own temperature and network and fixes itself.',
    results:
      'Likwiid Home runs every day in one pilot home in Lebanon: 7 metered circuits with daily and weekly history, 3 motorized curtains, the air conditioner, 2 TV boxes and room sensors. The app has four tabs, Home, Rooms, Energy and System, and now covers solar and batteries, weather for 16 days and a home internet page with ad blocking. Readings from the pilot\'s breakers still arrive a few times a day through their maker\'s cloud, so they are not live. For client homes we choose devices that work locally. Planned next: one second whole house metering. The screenshots show demo data.',
    techStack: ['Raspberry Pi', 'Home Assistant', 'ESPHome', 'ESP32', 'TypeScript', 'Fastify', 'SQLite', 'React Native', 'Expo', 'Python', 'Docker'],
    images: [
      '/images/projects/pie-home/phone-home.webp',
      '/images/projects/pie-home/phone-rooms.webp',
      '/images/projects/pie-home/phone-weather.webp',
    ],
    previewAlt: 'Likwiid Home phone app home screen showing a demo house',
    companion: {
      title: 'The wall screen',
      summary:
        'A 7 inch touch screen on the wall shows the same home at a glance: power for each circuit, a house total with 24 hour and 7 day graphs, climate, TV and curtains. It works with no internet, and every switch that cuts power asks for a second tap first.',
      platform: 'web',
      images: [
        '/images/projects/pie-home/case-wall-home.webp',
        '/images/projects/pie-home/case-wall-breakers.webp',
        '/images/projects/pie-home/case-wall-graph.webp',
      ],
    },
    featured: false,
    productPage: { name: 'Likwiid Home', path: '/likwiid-home' },
    platform: 'mobile',
  },
  {
    id: 'gite-de-la-gorge',
    status: 'live',
    slug: 'gite-de-la-gorge',
    title: 'Hiking Gîte Website',
    subtitle: 'The changes a family gîte in the Moroccan Middle Atlas asked for, and a phone first preview of its own content',
    client: 'Gîte de la Gorge',
    category: 'Enterprise',
    year: '2026',
    oneLiner: 'Three changes to a hiking gîte\'s website, done as asked, and a phone first preview of the same content.',
    description:
      'Gîte de la Gorge is a family run hiking gîte in a renovated traditional Amazigh house in Chaabt, in the Middle Atlas near Boulemane. It sleeps up to 40 and hosts hikers, mountain bikers, paragliders and school groups. The family runs it between Morocco and France, and their website is one they built themselves.',
    challenge:
      'The owner wanted three things on the website: no contact form, because he answers by email and phone and the form got in the way; one phone number taken off; and the 2025 and 2026 guest book added. He did not want online booking. Guests write or call, and the family answers them directly.',
    approach:
      'We made exactly those three changes on the site the family already had, and kept everything else as it was. The handwritten guest book pages were typed up and published as two new pages with their photos, linked from the menu. The family checked each page before anything went live. Separately, we rebuilt their own text and photos as a phone first preview in French and English, to show what the same site could look like on a phone, still with no booking.',
    results:
      'The three changes went live on 1 December 2026. The preview is online and kept out of search engines: a finder for the 30 hikes the gîte offers, the prices in dirhams with a stay estimate, a wall of 133 guest book messages from 2010 to 2024, and a getting there page with a map and the family\'s printed card, whose back works as a road map to the gîte. Every way to ask ends in an email or a phone call to the family, as the owner wants.',
    businessResult:
      'Gîte de la Gorge has the three changes it asked for live on its own website, and a phone first preview of its content in French and English.',
    techStack: ['WordPress', 'React', 'Vite', 'React Router', 'Framer Motion', 'Leaflet', 'GitHub Pages'],
    images: [
      '/images/projects/gite-de-la-gorge/phone-home.webp',
      '/images/projects/gite-de-la-gorge/phone-hikes.webp',
      '/images/projects/gite-de-la-gorge/phone-estimate.webp',
      '/images/projects/gite-de-la-gorge/phone-directions.webp',
      '/images/projects/gite-de-la-gorge/phone-card.webp',
    ],
    previewAlt: 'The phone first preview of the Gîte de la Gorge website, opening on the gîte at sunset in Chaabt',
    featured: false,
    platform: 'mobile',
    platformLabel: 'Website, phone first',
    liveUrl: 'https://gabrielghsoub.github.io/gite-de-la-gorge-preview/',
    liveLabel: 'See the preview',
    heroImage: '/images/projects/gite-de-la-gorge/phone-home.webp',
    forOwners: true,
  },
]

// Display order on /software and for "Next project" navigation: work for owners first, then
// client apps, then our own apps, with the ones that have nothing public to open last.
const leadProjectIds = [
  'escuela-nautica-valencia',
  'gite-de-la-gorge',
  'padel-booking',
  'parallel',
  'gcg-website',
  'rag-regulation',
  'basemile',
  'plateclimb',
  'woop',
  'sems',
  'voxflow',
  'breathebreak',
]

const leadProjectIdSet = new Set(leadProjectIds)

const withEnrichment = (project: Project): Project => {
  const enrichment = projectEnrichment[project.slug]
  return enrichment ? { ...project, ...enrichment } : project
}

export const projects: Project[] = [
  ...leadProjectIds.map((id) => {
    const project = projectCatalog.find((item) => item.id === id)
    if (!project) throw new Error(`Missing lead project: ${id}`)
    return project
  }),
  ...projectCatalog.filter((project) => !leadProjectIdSet.has(project.id)),
].map(withEnrichment)
