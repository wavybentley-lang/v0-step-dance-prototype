import {
  Calendar,
  CalendarRange,
  Crown,
  Flame,
  MicVocal,
  Music4,
  PersonStanding,
  Star,
  Tag,
  Theater,
  Ticket,
  Users,
  Wind,
  type LucideIcon,
} from "lucide-react"

export type NavLink = {
  href: string
  label: string
}

export type Course = {
  title: string
  age: string
  description: string
  image: string
  Icon: LucideIcon
}

export type CourseCategory = {
  label: string
  courses: Course[]
}

export type ScheduleDay = {
  day: string
  classes: {
    time: string
    name: string
  }[]
}

export type TeamMember = {
  photo: string
  name: string
  role: string
  bio: string
}

export const brand = {
  name: "Step Dance School",
  shortName: "Step Dance",
  tagline: "Costruisci con noi il tuo talento, passo dopo passo.",
  logo: "",
  phone: "+39 393 514 4234",
  phoneHref: "tel:+393935144234",
  whatsappHref: "https://wa.me/393935144234",
  email: "segreteria@stepsdance.it",
  emailHref: "mailto:segreteria@stepsdance.it",
  instagramHref: "https://www.instagram.com/scuolastepsdance/",
  facebookHref: "https://www.facebook.com/stepsdanceschool/",
  website: "https://www.stepsdance.it",
  mapsHref: "https://maps.google.com/?q=Via+E.+Reverberi,+28,+00043+Ciampino+RM,+Italy",
  primaryLocation: "Via E. Reverberi, 28",
  secondaryLocation: "00043 Ciampino RM",
  cityLine: "Italy",
  hours:
    "Lunedi: 9:30 - 21:30\n" +
    "Martedi: 9:30 - 21:30\n" +
    "Mercoledi: 9:30 - 21:30\n" +
    "Giovedi: 9:30 - 21:30\n" +
    "Venerdi: 9:30 - 21:30\n" +
    "Sabato: Chiuso\n" +
    "Domenica: Chiuso",
  copyright: " 2026 Step Dance School",
}

export const navLinks: NavLink[] = [
  { href: "#chi-siamo", label: "Chi Siamo" },
  { href: "#corsi", label: "Corsi" },
  { href: "#prezzi", label: "Prezzi" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contatti", label: "Contatti" },
]

export const stats = [
  { number: "DANZA", label: "CANTO E RECITAZIONE" },
  { number: "BAMBINI", label: "TEEN E ADULTI" },
  { number: "MUSICAL", label: "THEATRE E MUSICA" },
  { number: "WHATSAPP", label: "PER INFO VELOCI" },
]

export const courseCategories: CourseCategory[] = [
  {
    label: "Percorsi Artistici",
    courses: [
      {
        title: "Danza",
        age: "Tutti i livelli",
        description: "Lezioni pensate per sviluppare tecnica, coordinazione, espressivita e presenza scenica passo dopo passo.",
        image: "/stepdance/nostrimomenti.jpg",
        Icon: Flame,
      },
      {
        title: "Canto",
        age: "Tutti i livelli",
        description: "Un percorso sulla voce, sul respiro e sull'interpretazione per costruire sicurezza e identita artistica.",
        image: "/stepdance/nostrimomenti2.jpg",
        Icon: MicVocal,
      },
      {
        title: "Recitazione",
        age: "Tutti i livelli",
        description: "Laboratori dedicati a espressione, presenza scenica, ascolto e lavoro sul personaggio.",
        image: "/stepdance/nostrimomenti3.jpg",
        Icon: Theater,
      },
    ],
  },
  {
    label: "Performance e Specialita",
    courses: [
      {
        title: "Musical Theatre",
        age: "Bambini, teen e adulti",
        description: "Unione di danza, canto e recitazione in un percorso completo per il palcoscenico.",
        image: "/new/chisiamo.jpg",
        Icon: Star,
      },
      {
        title: "Musica",
        age: "Bambini, teen e adulti",
        description: "Percorsi musicali per avvicinarsi al linguaggio sonoro con sensibilita, ritmo e creativita.",
        image: "/contactformimage.jpg",
        Icon: Music4,
      },
      {
        title: "Pole Dance",
        age: "Teen e adulti",
        description: "Allenamento tecnico ed espressivo che unisce forza, controllo, fluidita e consapevolezza del corpo.",
        image: "/owner.jpg",
        Icon: Wind,
      },
    ],
  },
  {
    label: "Programmi per Eta",
    courses: [
      {
        title: "Programmi Bambini",
        age: "3-10 anni",
        description: "Attivita su misura per i piu piccoli, con attenzione a gioco, coordinazione e fiducia in se.",
        image: "/new/nostrimomenti1.jpg",
        Icon: Users,
      },
      {
        title: "Programmi Teen",
        age: "11-17 anni",
        description: "Percorsi dinamici per ragazzi che vogliono crescere tecnicamente e trovare il proprio stile.",
        image: "/new/nostrimomenti2.jpg",
        Icon: PersonStanding,
      },
      {
        title: "Programmi Adulti",
        age: "18+",
        description: "Classi pensate per chi vuole iniziare o proseguire il proprio percorso artistico con continuita.",
        image: "/new/nostrimomenti3.jpg",
        Icon: Users,
      },
    ],
  },
]

export const featuredGalleryPhotos: { src: string; alt: string }[] = [
  { src: "/newgeneration/nostrimomenti.jpg", alt: "Step Dance School momento 1" },
  { src: "/newgeneration/nostrimomenti2.jpg", alt: "Step Dance School momento 2" },
  { src: "/newgeneration/nostrimomenti3.jpg", alt: "Step Dance School momento 3" },
]

export const allGalleryPhotos = [
  "/group_outside_.jpg", "/inside_school_children_lesson.jpg", "/male_female_duo.jpg",
  "/outside_event_students.jpg", "/solo_female_air_dance.jpg", "/student_green_dress.jpg",
  "/air_dance_student.jpg", "/collage_children_group.jpg", "/group_male_female_stuends_stage.jpg",
  "/IMG_8356.JPG.webp", "/IMG_8357.JPG.webp", "/IMG_8359.JPG.webp", "/IMG_8360.JPG.webp",
  "/IMG_8363.JPG.webp", "/IMG_8364.JPG.webp", "/IMG_8367.JPG.webp", "/IMG_8368.JPG.webp",
  "/IMG_8369.JPG.webp", "/IMG_8370.JPG.webp", "/IMG_8371.JPG.webp", "/IMG_8373.JPG.webp",
  "/IMG_8377.JPG.webp", "/IMG_8378.JPG.webp", "/IMG_8379.JPG.webp", "/IMG_8380.JPG.webp",
  "/IMG_8382.JPG.webp", "/IMG_8383.JPG.webp", "/IMG_8385.JPG.webp", "/IMG_8387.JPG.webp",
  "/IMG_8390.JPG.webp", "/IMG_8396.JPG.webp", "/IMG_8402.JPG.webp", "/IMG_8413.webp",
  "/additional/saggio-ateneo-agropoli-1.webp", "/additional/saggio-ateneo-agropoli-2.webp",
  "/additional/performance-ateneo-agropoli.webp", "/additional/spettacolo-fine-anno-ateneo-1.webp",
  "/additional/spettacolo-fine-anno-ateneo-3.webp", "/additional/spettacolo-fine-anno-ateneo.webp",
  "/additional/danza-femminile-sedia-agropoli.webp", "/additional/female-perform-sitting-chair.webp",
  "/additional/female-solo.webp", "/additional/females-group-perform.webp",
  "/additional/females-perform-stage.webp", "/additional/females-performs3.webp",
  "/additional/group-performance-4.webp", "/additional/group-performance-all-black.webp",
  "/additional/groupd-perform-1.webp", "/additional/kid-perform-solo.webp",
  "/additional/kid-solo-performance.webp", "/additional/kids-group-performance.webp",
  "/additional/kids-performance.webp", "/additional/kids-performance1.webp",
  "/additional/m-f-performa1.webp", "/additional/male-dancer.webp",
  "/additional/male-fdemale-performance4.webp", "/additional/male-female-ballet-1.webp",
  "/additional/coppia-balletto-ateneo-agropoli.webp",
  "/additional/coppia-balletto-ateneo-agropoli-3.webp",
  "/additional/duo-danza-ateneo-agropoli.webp", "/additional/gruppo-misto-performance-ateneo.webp",
  "/additional/coppia-performance-ateneo-cilento.webp",
  "/additional/coppia-danza-moderna-agropoli.webp",
  "/additional/coppia-danza-moderna-agropoli-1.webp",
  "/additional/coppia-danza-moderna-agropoli-2.webp",
  "/additional/coppia-danza-moderna-agropoli-4.webp",
  "/additional/coppia-performance-palcoscenico-1.webp",
  "/additional/coppia-performance-palcoscenico-2.webp",
  "/additional/coppia-performance-palcoscenico-3.webp",
  "/additional/coppia-danza-ateneo.webp", "/additional/gruppo-misto-danza-ateneo-3.webp",
  "/additional/danzatore-performance-agropoli-2.webp",
  "/additional/danzatore-solo-ateneo-agropoli.webp",
  "/additional/danzatore-solo-palcoscenico-agropoli.webp",
  "/additional/danzatore-solo-palcoscenico-agropoli-1.webp",
  "/additional/duo-misto-performance-ateneo.webp",
  "/additional/uomo-danza-performance-agropoli.webp",
  "/additional/performance-danza-ateneo-agropoli.webp",
  "/additional/due-ragazze-palcoscenico-ateneo.webp",
  "/additional/donna-danza-performance-agropoli-3.webp",
  "/additional/donna-danza-rosso-ateneo-agropoli.webp",
  "/additional/donne-performance-ateneo-agropoli-2.webp",
]

export const salaArmoniaSchedule: ScheduleDay[] = []

export const salaRitmoSchedule = salaArmoniaSchedule

export const scheduleBookingServices = []

export const scheduleContactInfo = {
  address: "Via E. Reverberi, 28, 00043 Ciampino RM, Italy",
  phone: "+39 393 514 4234",
}

export const pricingCards = [
  { Icon: Ticket, title: "Lezione di Prova", description: "Il modo migliore per conoscere Step Dance School e trovare il percorso piu adatto a te." },
  { Icon: Calendar, title: "Percorsi Mensili", description: "Soluzioni flessibili per seguire con continuita corsi di danza, canto, recitazione e musica." },
  { Icon: CalendarRange, title: "Programmi Stagionali", description: "Formule dedicate a chi vuole costruire un percorso strutturato durante l'anno accademico." },
  { Icon: Crown, title: "Percorsi Completi", description: "Per chi desidera una crescita artistica continuativa tra lezioni, tecnica e preparazione scenica." },
]

export const pricingHighlights = [
  { Icon: Tag, title: "Informazioni Personalizzate", description: "Contattaci per conoscere disponibilita, programmi, iscrizioni e lezioni di prova." },
  { Icon: Users, title: "Percorsi per Tutti", description: "Step Dance School propone attivita per bambini, teen e adulti con livelli diversi di esperienza." },
]
