"use client";

import { useState } from "react";

/* ─── Icon Components ─── */
function CheckIcon() {
  return (
    <svg className="w-5 h-5 text-green-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

function StarIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
    </svg>
  );
}

function ChevronDownIcon({ open }: { open: boolean }) {
  return (
    <svg className={`w-5 h-5 transition-transform duration-300 ${open ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  );
}

/* ─── Data ─── */

const days = [
  {
    day: 1,
    title: "Fundamenten",
    subtitle: "Leren communiceren met AI",
    color: "bg-blue-500",
    colorLight: "bg-blue-50",
    textColor: "text-blue-600",
    borderColor: "border-blue-200",
    items: [
      "Terminal basics - slechts 8 commando\u2019s",
      "Je eerste gesprek met Claude Code",
      "Een persoonlijk visitekaartje bouwen",
      "Een complete Recepten App bouwen",
      "De Prompt Piramide leren",
      "Fouten oplossen als een pro",
    ],
    result: "Je hebt een werkende website + recepten app gebouwd",
  },
  {
    day: 2,
    title: "Bouwen",
    subtitle: "Je eigen project van idee naar app",
    color: "bg-emerald-500",
    colorLight: "bg-emerald-50",
    textColor: "text-emerald-600",
    borderColor: "border-emerald-200",
    items: [
      "CLAUDE.md - het geheime wapen",
      "Je eigen project starten",
      "Features toevoegen: dark mode, animaties, export",
      "Je app online zetten met Vercel",
      "Git basics - je vangnet",
      "Show & tell van je app",
    ],
    result: "Je eigen app staat LIVE op internet",
  },
  {
    day: 3,
    title: "Het AI Ecosysteem",
    subtitle: "De juiste tool voor de juiste job",
    color: "bg-purple-500",
    colorLight: "bg-purple-50",
    textColor: "text-purple-600",
    borderColor: "border-purple-200",
    items: [
      "Lovable - snel prototypen",
      "Google Gemini - creatief design",
      "Cursor - AI in je editor",
      "Supabase - database in de cloud",
      "v0 by Vercel - UI componenten",
      "Het Decision Framework",
    ],
    result: "Je kent 6+ AI tools en weet wanneer je welke gebruikt",
  },
  {
    day: 4,
    title: "Power User",
    subtitle: "Skills, agents & automatisering",
    color: "bg-orange-500",
    colorLight: "bg-orange-50",
    textColor: "text-orange-600",
    borderColor: "border-orange-200",
    items: [
      "Skills maken - je eigen gereedschapskist",
      "MCP - Claude verbinden met tools",
      "AI Agents bouwen",
      "Sub-agents - een team van AI\u2019s",
      "n8n automatisering kennismaking",
      "Je persoonlijke AI workflow ontwerpen",
    ],
    result: "Je hebt een AI-agent gebouwd die voor je werkt",
  },
];

const projects = [
  {
    level: "Beginner",
    difficulty: 1,
    color: "from-green-400 to-emerald-500",
    badgeColor: "bg-green-100 text-green-700",
    items: [
      {
        name: "Persoonlijk Visitekaartje",
        desc: "Een mooie website met je naam, foto en contactgegevens. Perfect om te delen via een link.",
        time: "30 min",
        learns: ["HTML basics", "Styling met kleuren", "Een link delen"],
      },
      {
        name: "Verlanglijstje App",
        desc: "Een app waar je cadeaus kunt toevoegen die je graag wilt. Deel de lijst met familie.",
        time: "45 min",
        learns: ["Formulieren", "Lijsten tonen", "Data opslaan"],
      },
      {
        name: "Motivatie Quote Generator",
        desc: "Klik op een knop en krijg een willekeurige motiverende quote te zien.",
        time: "30 min",
        learns: ["Knoppen", "Random content", "Animaties"],
      },
      {
        name: "Digitale Kookwekker",
        desc: "Een simpele timer die je kunt instellen voor het koken. Met alarm geluid.",
        time: "45 min",
        learns: ["Timers", "Geluid afspelen", "Invoervelden"],
      },
    ],
  },
  {
    level: "Gemiddeld",
    difficulty: 2,
    color: "from-blue-400 to-indigo-500",
    badgeColor: "bg-blue-100 text-blue-700",
    items: [
      {
        name: "Recepten Verzameling",
        desc: "Bewaar je favoriete recepten met ingredi\u00ebnten, foto\u2019s en bereidingstijd. Zoek en filter.",
        time: "90 min",
        learns: ["CRUD operaties", "Zoeken & filteren", "Local storage"],
      },
      {
        name: "Uitgaven Tracker",
        desc: "Houd bij wat je uitgeeft. Zie grafieken per categorie en per maand.",
        time: "2 uur",
        learns: ["Formulieren", "Grafieken", "Data berekeningen"],
      },
      {
        name: "Portfolio Website",
        desc: "Een professionele website om je werk te tonen. Met projecten, over-mij en contact.",
        time: "90 min",
        learns: ["Multi-pagina", "Responsive design", "Contactformulier"],
      },
      {
        name: "Quiz App",
        desc: "Maak je eigen quiz met meerkeuzevragen. Houd de score bij en toon het resultaat.",
        time: "90 min",
        learns: ["State management", "Conditionele logica", "Score systeem"],
      },
    ],
  },
  {
    level: "Gevorderd",
    difficulty: 3,
    color: "from-purple-400 to-violet-500",
    badgeColor: "bg-purple-100 text-purple-700",
    items: [
      {
        name: "Afspraken Planner",
        desc: "Klanten kunnen online afspraken inplannen. Met kalender, tijdslots en bevestigingsmail.",
        time: "3 uur",
        learns: ["Kalender UI", "Database (Supabase)", "Email notificaties"],
      },
      {
        name: "Klantenfeedback Dashboard",
        desc: "Verzamel feedback via een formulier en bekijk resultaten in een mooi dashboard.",
        time: "3 uur",
        learns: ["Database", "Dashboard design", "Data visualisatie"],
      },
      {
        name: "Factuur Generator",
        desc: "Vul klantgegevens in, voeg producten toe, en genereer een PDF factuur.",
        time: "3 uur",
        learns: ["PDF generatie", "Berekeningen", "Professioneel design"],
      },
      {
        name: "Blog Platform",
        desc: "Schrijf en publiceer blogposts. Met categorieën, zoeken en een mooie lees-ervaring.",
        time: "4 uur",
        learns: ["CMS functies", "Rich text editor", "SEO basics"],
      },
    ],
  },
  {
    level: "Expert",
    difficulty: 4,
    color: "from-orange-400 to-red-500",
    badgeColor: "bg-orange-100 text-orange-700",
    items: [
      {
        name: "SaaS Dashboard met Login",
        desc: "Een complete app met gebruikersregistratie, persoonlijke data, en een admin panel.",
        time: "1 dag",
        learns: ["Authenticatie", "Database relaties", "Admin panel"],
      },
      {
        name: "AI Content Generator",
        desc: "Een tool die AI gebruikt om blogposts, social media posts of emails te genereren.",
        time: "1 dag",
        learns: ["AI API integratie", "Prompt engineering", "Content workflows"],
      },
      {
        name: "E-commerce Webshop",
        desc: "Een simpele webshop met producten, winkelwagen en een checkout pagina.",
        time: "1-2 dagen",
        learns: [
          "Product management",
          "Winkelwagen logica",
          "Betaalintegratie",
        ],
      },
      {
        name: "AI Agent Workflow",
        desc: "Bouw een systeem waar meerdere AI\u2019s samenwerken: research, schrijven, en publiceren.",
        time: "1 dag",
        learns: [
          "Multi-agent systemen",
          "API chaining",
          "Workflow automatisering",
        ],
      },
    ],
  },
];

const faqs = [
  {
    q: "Moet ik kunnen programmeren?",
    a: "Nee! Deze training is speciaal ontworpen voor mensen zonder programmeerkennis. Je leert communiceren met AI die de code voor je schrijft. Je hoeft geen code te lezen of te begrijpen.",
  },
  {
    q: "Welke laptop heb ik nodig?",
    a: "Een Windows 10/11 of Mac laptop met minimaal 8 GB geheugen. Belangrijk: je moet software kunnen installeren (admin rechten). Bedrijfslaptops met IT-beperkingen werken vaak niet. Neem bij twijfel een priv\u00e9 laptop mee.",
  },
  {
    q: "Wat kost het om na de training verder te bouwen?",
    a: "De meeste tools die je leert hebben gratis versies. Claude Code kost ca. \u20ac5-10 per maand bij normaal gebruik. Vercel, Supabase en GitHub zijn gratis voor persoonlijk gebruik. Je kunt dus voor bijna niets doorwerken.",
  },
  {
    q: "Wat als ik vastloop tijdens de training?",
    a: "Daar is de trainer voor! Met maximaal 8 deelnemers krijg je persoonlijke aandacht. Bovendien is vastlopen onderdeel van het leerproces - je leert hoe je met AI problemen oplost.",
  },
  {
    q: "Kan ik na 4 dagen echt een app bouwen?",
    a: "Ja! Op dag 2 heb je al je eerste app live op internet staan. De meeste deelnemers gaan naar huis met 2-3 werkende projecten. Na de training kun je zelfstandig verder bouwen.",
  },
  {
    q: "Moet ik vooraf dingen installeren?",
    a: "Ja, je krijgt 1-2 weken vooraf een duidelijke installatiehandleiding met video\u2019s. Dit duurt ongeveer 30-45 minuten. Loop je vast? Mail de trainer en je wordt geholpen.",
  },
  {
    q: "Is er ook een 2-daagse variant?",
    a: "Ja! Als je alleen de basis wilt leren (dag 1 + 2), is er een 2-daagse optie. Je leert dan de fundamenten en bouwt je eerste eigen app. Dag 3 en 4 kun je later als vervolg doen.",
  },
  {
    q: "Wat voor soort apps kan ik bouwen?",
    a: "Alles van websites en portfolio\u2019s tot dashboards, booking-systemen, factuurgenerators, en zelfs AI-agents. De proefprojecten op deze pagina geven je een goed beeld van de mogelijkheden.",
  },
];

const tools = [
  {
    name: "Claude Code",
    desc: "Je AI-programmeur in de terminal",
    use: "Complexe apps, volledige controle",
    icon: "terminal",
  },
  {
    name: "Lovable",
    desc: "Visuele app builder",
    use: "Snelle prototypes, demo\u2019s",
    icon: "heart",
  },
  {
    name: "Cursor",
    desc: "AI in je code editor",
    use: "Code aanpassen, kleine edits",
    icon: "cursor",
  },
  {
    name: "Supabase",
    desc: "Database in de cloud",
    use: "Data opslaan, login systemen",
    icon: "database",
  },
  {
    name: "Gemini",
    desc: "Creatieve AI van Google",
    use: "Design, afbeeldingen, brainstorm",
    icon: "sparkle",
  },
  {
    name: "Vercel",
    desc: "Je app online zetten",
    use: "Deployen in 5 minuten",
    icon: "globe",
  },
];

const testimonials = [
  {
    text: "In 4 dagen leerde ik meer over app development dan in 4 jaar wachten op developers. Geen code geschreven. Wel 3 werkende apps gebouwd.",
    name: "Sandra M.",
    role: "Ondernemer",
  },
  {
    text: "Ik dacht dat apps bouwen alleen voor programmeurs was. Nu heb ik mijn eigen afsprakenplanner live staan. Mijn klanten zijn onder de indruk!",
    name: "Marco V.",
    role: "ZZP\u2019er",
  },
  {
    text: "De perfecte mix van theorie en praktijk. Na dag 1 had ik al het gevoel: dit kan ik. Na dag 4 wist ik het zeker.",
    name: "Fatima B.",
    role: "Marketing Manager",
  },
];

/* ─── Tool Icons ─── */
function ToolIcon({ icon }: { icon: string }) {
  const base = "w-8 h-8";
  switch (icon) {
    case "terminal":
      return (
        <svg className={base} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z" />
        </svg>
      );
    case "heart":
      return (
        <svg className={base} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
        </svg>
      );
    case "cursor":
      return (
        <svg className={base} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.042 21.672L13.684 16.6m0 0l-2.51 2.225.569-9.47 5.227 7.917-3.286-.672zm-7.518-.267A8.25 8.25 0 1120.25 10.5M8.288 14.212A5.25 5.25 0 1117.25 10.5" />
        </svg>
      );
    case "database":
      return (
        <svg className={base} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125" />
        </svg>
      );
    case "sparkle":
      return (
        <svg className={base} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
        </svg>
      );
    case "globe":
      return (
        <svg className={base} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
        </svg>
      );
    default:
      return null;
  }
}

/* ─── Difficulty Dots ─── */
function DifficultyDots({ level }: { level: number }) {
  return (
    <div className="flex gap-1.5">
      {[1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className={`w-3 h-3 rounded-full ${
            i <= level ? "bg-current" : "bg-gray-200"
          }`}
        />
      ))}
    </div>
  );
}

/* ─── FAQ Item ─── */
function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-gray-200 rounded-2xl overflow-hidden transition-all duration-300 hover:border-blue-200">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-6 text-left bg-white hover:bg-gray-50 transition-colors"
      >
        <span className="text-lg font-semibold text-gray-900 pr-4">{q}</span>
        <ChevronDownIcon open={open} />
      </button>
      <div
        className={`grid transition-all duration-300 ease-in-out ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="px-6 pb-6 text-gray-600 leading-relaxed">{a}</p>
        </div>
      </div>
    </div>
  );
}

/* ─── Main Page ─── */
export default function Home() {
  const [activeProject, setActiveProject] = useState(0);

  return (
    <div className="min-h-screen bg-white">
      {/* ─── Navigation ─── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                </svg>
              </div>
              <span className="font-bold text-lg text-gray-900">
                AI Builder Academy
              </span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#programma" className="text-sm text-gray-600 hover:text-blue-600 transition-colors">
                Programma
              </a>
              <a href="#tools" className="text-sm text-gray-600 hover:text-blue-600 transition-colors">
                Tools
              </a>
              <a href="#projecten" className="text-sm text-gray-600 hover:text-blue-600 transition-colors">
                Proefprojecten
              </a>
              <a href="#prijzen" className="text-sm text-gray-600 hover:text-blue-600 transition-colors">
                Prijzen
              </a>
              <a href="#faq" className="text-sm text-gray-600 hover:text-blue-600 transition-colors">
                FAQ
              </a>
            </div>
            <a
              href="#inschrijven"
              className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all hover:shadow-lg hover:shadow-blue-600/25"
            >
              Inschrijven
            </a>
          </div>
        </div>
      </nav>

      {/* ─── Hero ─── */}
      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-50/60 via-white to-white" />
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-40" />
        <div className="absolute top-40 right-1/4 w-96 h-96 bg-orange-100 rounded-full blur-3xl opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 rounded-full px-4 py-2 mb-8">
              <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
              <span className="text-sm font-medium text-blue-700">
                4-daagse training &middot; Geen code nodig
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight tracking-tight mb-6">
              Bouw je eigen apps
              <br />
              <span className="bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent">
                met AI als je developer
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
              Van nul naar werkende app in 4 dagen. Geen programmeerkennis nodig.
              Jij beschrijft wat je wilt, AI bouwt het. Ga naar huis met je eigen
              app live op internet.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#inschrijven"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-full text-lg transition-all hover:shadow-xl hover:shadow-blue-600/25 hover:-translate-y-0.5"
              >
                Start je AI-journey
                <ArrowRightIcon />
              </a>
              <a
                href="#programma"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold px-8 py-4 rounded-full text-lg transition-all"
              >
                Bekijk het programma
              </a>
            </div>
            {/* Social proof */}
            <div className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div
                      key={i}
                      className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 border-2 border-white flex items-center justify-center text-white text-xs font-bold"
                    >
                      {String.fromCharCode(64 + i)}
                    </div>
                  ))}
                </div>
                <span className="text-sm text-gray-600 font-medium">
                  50+ deelnemers
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((i) => (
                  <StarIcon
                    key={i}
                    className="w-5 h-5 text-yellow-400"
                  />
                ))}
                <span className="text-sm text-gray-600 font-medium ml-1">
                  4.9/5 beoordeling
                </span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-sm text-gray-600 font-medium">
                  Geen voorkennis nodig
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── For Who ─── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Voor wie is deze training?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Je hoeft niets te weten over programmeren. Alleen een laptop en een
              idee meenemen.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: "briefcase",
                title: "Ondernemers",
                desc: "Bouw je eigen tools zonder dure developers in te huren",
              },
              {
                icon: "sparkles",
                title: "No-code fans",
                desc: "Ga verder dan Zapier en Make - bouw echte applicaties",
              },
              {
                icon: "chart",
                title: "Professionals",
                desc: "Zet AI in voor productiviteit en automatiseer taken",
              },
              {
                icon: "lightbulb",
                title: "Nieuwsgierigen",
                desc: "Ontdek 'vibe coding' - de toekomst van software bouwen",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-8 border border-gray-100 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-50 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-50 group-hover:bg-blue-100 flex items-center justify-center mb-5 transition-colors">
                  <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    {item.icon === "briefcase" && (
                      <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0" />
                    )}
                    {item.icon === "sparkles" && (
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                    )}
                    {item.icon === "chart" && (
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
                    )}
                    {item.icon === "lightbulb" && (
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
                    )}
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── How It Works ─── */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Hoe werkt het?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Geen code typen. Je beschrijft in gewoon Nederlands wat je wilt, en
              AI bouwt het voor je.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                step: "1",
                title: "Beschrijf je idee",
                desc: 'Vertel in je eigen woorden wat je wilt. Bijvoorbeeld: "Maak een recepten app met een zoekfunctie."',
                color: "from-blue-500 to-blue-600",
              },
              {
                step: "2",
                title: "AI bouwt het",
                desc: "Claude Code schrijft alle code, maakt de pagina\u2019s, en zorgt dat alles werkt. In minuten.",
                color: "from-purple-500 to-purple-600",
              },
              {
                step: "3",
                title: "Jouw app is live",
                desc: "Met \u00e9\u00e9n klik staat je app online. Deel de link met iedereen. Klaar!",
                color: "from-emerald-500 to-emerald-600",
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mx-auto mb-6 shadow-lg`}
                >
                  <span className="text-2xl font-bold text-white">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          {/* Example prompt */}
          <div className="mt-16 max-w-3xl mx-auto">
            <div className="bg-gray-900 rounded-2xl p-6 sm:p-8 shadow-2xl">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
                <span className="ml-3 text-gray-500 text-sm font-mono">
                  terminal
                </span>
              </div>
              <div className="space-y-3 font-mono text-sm sm:text-base">
                <p className="text-gray-400">
                  <span className="text-green-400">$</span> claude
                </p>
                <p className="text-blue-400">
                  &gt; Maak een recepten app met een zoekbalk, filters op
                  bereidingstijd, en mooie kaartjes met foto&apos;s. Gebruik warme
                  kleuren.
                </p>
                <p className="text-gray-400 animate-pulse">
                  Claude is aan het bouwen...
                </p>
                <p className="text-green-400">
                  Klaar! Je app draait op localhost:3000
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Program / 4 Days ─── */}
      <section id="programma" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Het 4-daagse programma
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Elke dag bouw je iets op. Van je eerste website tot een AI-agent die
              voor je werkt.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {days.map((d) => (
              <div
                key={d.day}
                className={`bg-white rounded-2xl border ${d.borderColor} p-8 hover:shadow-lg transition-all duration-300`}
              >
                <div className="flex items-start gap-4 mb-6">
                  <div
                    className={`${d.color} text-white w-14 h-14 rounded-2xl flex items-center justify-center text-xl font-bold shrink-0 shadow-lg`}
                  >
                    {d.day}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">
                      {d.title}
                    </h3>
                    <p className="text-gray-500">{d.subtitle}</p>
                  </div>
                </div>
                <ul className="space-y-3 mb-6">
                  {d.items.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckIcon />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
                <div className={`${d.colorLight} rounded-xl p-4`}>
                  <p className={`text-sm font-semibold ${d.textColor}`}>
                    Resultaat: {d.result}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Tools ─── */}
      <section id="tools" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              De tools die je leert
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Niet \u00e9\u00e9n tool, maar een hele gereedschapskist. Je leert welke tool
              wanneer het beste werkt.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.map((tool) => (
              <div
                key={tool.name}
                className="bg-white rounded-2xl border border-gray-100 p-7 hover:border-blue-200 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-blue-50 group-hover:bg-blue-100 flex items-center justify-center mb-5 text-blue-600 transition-colors">
                  <ToolIcon icon={tool.icon} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">
                  {tool.name}
                </h3>
                <p className="text-gray-500 text-sm mb-3">{tool.desc}</p>
                <p className="text-blue-600 text-sm font-medium">
                  {tool.use}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Practice Projects ─── */}
      <section id="projecten" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Proefprojecten
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Van eenvoudig tot expert. Kies een project dat bij je niveau past en
              bouw het met AI.
            </p>
          </div>

          {/* Level tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {projects.map((p, i) => (
              <button
                key={p.level}
                onClick={() => setActiveProject(i)}
                className={`px-6 py-3 rounded-full font-semibold text-sm transition-all ${
                  activeProject === i
                    ? "bg-gray-900 text-white shadow-lg"
                    : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
                }`}
              >
                <span className="flex items-center gap-2">
                  {p.level}
                  <span className="flex gap-0.5">
                    {Array.from({ length: p.difficulty }).map((_, j) => (
                      <span key={j} className="text-xs">
                        {activeProject === i ? "\u2b50" : "\u25cf"}
                      </span>
                    ))}
                  </span>
                </span>
              </button>
            ))}
          </div>

          {/* Project cards */}
          <div className="grid sm:grid-cols-2 gap-6">
            {projects[activeProject].items.map((proj) => (
              <div
                key={proj.name}
                className="bg-white rounded-2xl border border-gray-100 p-7 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={`${projects[activeProject].badgeColor} px-3 py-1 rounded-full text-xs font-semibold`}
                  >
                    {projects[activeProject].level}
                  </div>
                  <div className="flex items-center gap-1.5 text-gray-400">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-sm">{proj.time}</span>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {proj.name}
                </h3>
                <p className="text-gray-600 mb-5 leading-relaxed">
                  {proj.desc}
                </p>
                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                    Wat je leert
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {proj.learns.map((l) => (
                      <span
                        key={l}
                        className="bg-gray-100 text-gray-600 px-3 py-1 rounded-lg text-xs font-medium"
                      >
                        {l}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Difficulty legend */}
          <div className="mt-10 text-center">
            <p className="text-sm text-gray-500">
              Begin bij Beginner en werk je omhoog. Elk project bouwt voort op wat
              je eerder hebt geleerd.
            </p>
          </div>
        </div>
      </section>

      {/* ─── Testimonials ─── */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Wat deelnemers zeggen
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="bg-white rounded-2xl border border-gray-100 p-8 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <StarIcon key={i} className="w-5 h-5 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 leading-relaxed mb-6 italic">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-bold text-sm">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">
                      {t.name}
                    </p>
                    <p className="text-gray-500 text-xs">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Pricing ─── */}
      <section id="prijzen" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Investeer in jezelf
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Kies het pakket dat bij je past. Kleine groepen voor maximale
              persoonlijke aandacht.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* 2-day */}
            <div className="bg-white rounded-2xl border border-gray-200 p-8 hover:shadow-lg transition-all">
              <div className="mb-6">
                <p className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">
                  Basis
                </p>
                <h3 className="text-2xl font-bold text-gray-900">
                  2-daagse Training
                </h3>
                <p className="text-gray-500 mt-1">Dag 1 + 2</p>
              </div>
              <div className="mb-6">
                <span className="text-4xl font-extrabold text-gray-900">
                  &euro;895
                </span>
                <span className="text-gray-500 ml-1">p.p. excl. BTW</span>
              </div>
              <ul className="space-y-3 mb-8">
                {[
                  "Terminal & Claude Code basics",
                  "Je eerste eigen app bouwen",
                  "App live op internet",
                  "Git basics",
                  "Lunch inbegrepen (2x)",
                  "Alle materialen",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckIcon />
                    <span className="text-gray-700 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#inschrijven"
                className="block w-full text-center bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3.5 rounded-full transition-all"
              >
                Kies dit pakket
              </a>
            </div>

            {/* 4-day */}
            <div className="bg-white rounded-2xl border-2 border-blue-500 p-8 shadow-xl relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-sm font-bold px-5 py-1.5 rounded-full">
                Populairst
              </div>
              <div className="mb-6">
                <p className="text-sm font-semibold text-blue-600 uppercase tracking-wider mb-2">
                  Compleet
                </p>
                <h3 className="text-2xl font-bold text-gray-900">
                  4-daagse Training
                </h3>
                <p className="text-gray-500 mt-1">Het volledige programma</p>
              </div>
              <div className="mb-6">
                <span className="text-4xl font-extrabold text-gray-900">
                  &euro;1.995
                </span>
                <span className="text-gray-500 ml-1">p.p. excl. BTW</span>
              </div>
              <ul className="space-y-3 mb-8">
                {[
                  "Alles van de 2-daagse",
                  "6+ AI tools leren",
                  "Database & authenticatie",
                  "AI Agents bouwen",
                  "Skills & MCP plugins",
                  "Automatisering met n8n",
                  "Lunch inbegrepen (4x)",
                  "1 maand nazorg",
                  "Community toegang",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckIcon />
                    <span className="text-gray-700 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#inschrijven"
                className="block w-full text-center bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 rounded-full transition-all hover:shadow-lg hover:shadow-blue-600/25"
              >
                Kies dit pakket
              </a>
            </div>

            {/* In-company */}
            <div className="bg-white rounded-2xl border border-gray-200 p-8 hover:shadow-lg transition-all">
              <div className="mb-6">
                <p className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">
                  Teams
                </p>
                <h3 className="text-2xl font-bold text-gray-900">
                  In-Company
                </h3>
                <p className="text-gray-500 mt-1">Op locatie bij jou</p>
              </div>
              <div className="mb-6">
                <span className="text-4xl font-extrabold text-gray-900">
                  Op maat
                </span>
              </div>
              <ul className="space-y-3 mb-8">
                {[
                  "Max 8 personen per groep",
                  "Op jullie locatie",
                  "Branche-specifieke voorbeelden",
                  "Maatwerk programma mogelijk",
                  "Alle materialen & tools",
                  "Nazorg & community",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckIcon />
                    <span className="text-gray-700 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#inschrijven"
                className="block w-full text-center bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3.5 rounded-full transition-all"
              >
                Vraag een offerte aan
              </a>
            </div>
          </div>

          {/* Discount note */}
          <div className="text-center mt-10">
            <p className="text-gray-500 text-sm">
              Early bird korting: 15% bij inschrijving 4 weken vooraf &middot;
              Groepskorting: 10% bij 3+ deelnemers
            </p>
          </div>
        </div>
      </section>

      {/* ─── Preparation ─── */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-14">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Voorbereiding
              </h2>
              <p className="text-lg text-gray-600">
                Je krijgt 1-2 weken vooraf een handleiding met video&apos;s. Dit is
                wat je nodig hebt:
              </p>
            </div>
            <div className="space-y-4">
              {[
                {
                  title: "Accounts aanmaken (gratis)",
                  items: [
                    "GitHub account",
                    "Vercel account",
                    "Google account (voor Gemini)",
                    "Lovable account",
                  ],
                  icon: "user",
                },
                {
                  title: "Software installeren",
                  items: [
                    "Visual Studio Code",
                    "Node.js (klik overal 'Next')",
                    "Claude Code (1 commando in terminal)",
                    "Git",
                  ],
                  icon: "download",
                },
                {
                  title: "Op de dag zelf",
                  items: [
                    "Laptop meenemen (met admin rechten)",
                    "Je API key krijg je van de trainer",
                    "Geen creditcard nodig",
                    "Een idee voor je eigen app (optioneel)",
                  ],
                  icon: "calendar",
                },
              ].map((section) => (
                <div
                  key={section.title}
                  className="bg-gray-50 rounded-2xl p-7 border border-gray-100"
                >
                  <h3 className="text-lg font-bold text-gray-900 mb-4">
                    {section.title}
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {section.items.map((item) => (
                      <div key={item} className="flex items-center gap-3">
                        <CheckIcon />
                        <span className="text-gray-700">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 bg-blue-50 border border-blue-100 rounded-2xl p-6 text-center">
              <p className="text-blue-700 font-medium">
                Loop je vast bij de voorbereiding? Geen stress! Mail ons en we
                helpen je er doorheen.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section id="faq" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-14">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Veelgestelde vragen
              </h2>
            </div>
            <div className="space-y-3">
              {faqs.map((faq) => (
                <FaqItem key={faq.q} q={faq.q} a={faq.a} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA / Inschrijven ─── */}
      <section id="inschrijven" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-3xl p-10 sm:p-16 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full">
              <div className="absolute top-10 left-10 w-72 h-72 bg-blue-500 rounded-full blur-3xl opacity-40" />
              <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-400 rounded-full blur-3xl opacity-20" />
            </div>
            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-6">
                Klaar om te bouwen?
              </h2>
              <p className="text-blue-100 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
                Sluit je aan bij de volgende groep AI Builders. Maximaal 8
                deelnemers per training voor persoonlijke begeleiding.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="mailto:info@primaautomation.nl?subject=Inschrijving AI Builder Academy"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white text-blue-600 font-bold px-10 py-4 rounded-full text-lg transition-all hover:shadow-xl hover:-translate-y-0.5"
                >
                  Schrijf je in
                  <ArrowRightIcon />
                </a>
                <a
                  href="mailto:info@primaautomation.nl?subject=Vraag over AI Builder Academy"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-blue-500/30 hover:bg-blue-500/40 text-white font-semibold px-10 py-4 rounded-full text-lg transition-all border border-blue-400/30"
                >
                  Stel een vraag
                </a>
              </div>
              <p className="text-blue-200 text-sm mt-8">
                Volgende training: neem contact op voor beschikbare data
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Footer ─── */}
      <footer className="py-12 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                </svg>
              </div>
              <span className="font-bold text-gray-900">
                AI Builder Academy
              </span>
              <span className="text-gray-400 text-sm ml-2">
                door PrimaAutomation.nl
              </span>
            </div>
            <div className="flex items-center gap-6 text-sm text-gray-500">
              <a href="#programma" className="hover:text-blue-600 transition-colors">
                Programma
              </a>
              <a href="#projecten" className="hover:text-blue-600 transition-colors">
                Projecten
              </a>
              <a href="#prijzen" className="hover:text-blue-600 transition-colors">
                Prijzen
              </a>
              <a href="#faq" className="hover:text-blue-600 transition-colors">
                FAQ
              </a>
            </div>
            <p className="text-sm text-gray-400">
              &copy; 2026 PrimaAutomation.nl
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
