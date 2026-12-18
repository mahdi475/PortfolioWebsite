import { Language } from './types';

// All the longer texts on the page, in English and Swedish. Change them here.

type Text = Record<Language, string>;

export interface Link {
  label: Text;
  href: string;
}

export interface Project {
  id: string;
  title: string;
  year: Text;
  summary: Text;
  highlights: Text[];
  stack: string[];
  links: Link[];
  note?: Text;
}

export interface Job {
  role: Text;
  company: Text;
  place: Text;
  dates: Text;
  summary?: Text;
  highlights: Text[];
  links?: Link[];
}

export interface School {
  name: Text;
  place: Text;
  program: Text;
  dates: Text;
}

export interface SkillGroup {
  label: Text;
  items: Text;
}

const code = (href: string): Link => ({ label: { en: 'Code', sv: 'Kod' }, href });
const live = (href: string): Link => ({ label: { en: 'Live site', sv: 'Live' }, href });

export const hero = {
  tagline: {
    en: 'Computer engineering student · Software, AI and systems',
    sv: 'Datateknikstudent · Mjukvara, AI och system',
  },
  status: {
    en: 'Open to summer internships 2027',
    sv: 'Söker sommarpraktik 2027',
  },
  paragraphs: [
    {
      en: "I study computer engineering at University West in Sweden and graduate in June 2027. Until January 2027 I'm an Erasmus+ exchange student at UC3M in Madrid.",
      sv: 'Jag läser datateknik på Högskolan Väst och tar examen i juni 2027. Fram till januari 2027 är jag Erasmus+-student på UC3M i Madrid.',
    },
    {
      en: "I'm looking for a summer internship in 2027 or a first job after I graduate. I'm interested in software, web, AI and systems, and I'm open to jobs both in Sweden and abroad.",
      sv: 'Jag söker sommarpraktik 2027 eller ett första jobb efter examen. Jag är intresserad av mjukvara, webb, AI och system, och är öppen för jobb både i Sverige och utomlands.',
    },
    {
      en: 'Outside of tech I play football and chess and go to the gym.',
      sv: 'Utanför tekniken spelar jag fotboll och schack och tränar på gym.',
    },
  ] as Text[],
};

export const projects: Project[] = [
  {
    id: 'job-mail-bot',
    title: 'Telegram Job Mail Bot',
    year: { en: '2026', sv: '2026' },
    summary: {
      en: 'During my internship search I got around 100 emails a day. This bot reads them for me and sends the important ones to my phone.',
      sv: 'Under min praktiksökning fick jag runt 100 mejl om dagen. Den här boten läser dem åt mig och skickar de viktiga till min telefon.',
    },
    highlights: [
      {
        en: 'Uses the Gemini API to sort job mail into 10 categories, with the answer forced into a fixed JSON format',
        sv: 'Använder Gemini API för att sortera jobbmejl i 10 kategorier, med svaret låst till ett fast JSON-format',
      },
      {
        en: 'If the API fails, it retries with exponential backoff and then falls back to simple rules, so no email is lost',
        sv: 'Om API:et inte svarar försöker den igen med exponentiell backoff och faller sedan tillbaka på enkla regler, så att inget mejl tappas bort',
      },
      {
        en: 'Sends two Telegram digests a day, plus a /check command. Runs as a systemd service on a free Linux VM',
        sv: 'Skickar två sammanfattningar om dagen på Telegram, plus ett /check-kommando. Körs som en systemd-tjänst på en gratis Linux-VM',
      },
    ],
    stack: ['Python', 'Gemini API', 'IMAP', 'Telegram Bot API', 'systemd'],
    links: [],
    note: {
      en: "The code is in a private repository, but I'm happy to show it.",
      sv: 'Koden ligger i ett privat repo, men jag visar den gärna.',
    },
  },
  {
    id: 'banking-intent-classifier',
    title: 'Banking Intent Classifier',
    year: { en: '2026', sv: '2026' },
    summary: {
      en: 'A model that reads a customer’s message to a bank, like “I still have not received my new card”, and finds which of 77 intents it belongs to.',
      sv: 'En modell som läser ett kundmeddelande till en bank, till exempel ”I still have not received my new card”, och avgör vilken av 77 avsikter det hör till.',
    },
    highlights: [
      {
        en: 'Trained a TextCNN and a Transformer written from scratch in PyTorch. The best model gets 91.5% test accuracy',
        sv: 'Tränade en TextCNN och en Transformer skriven från grunden i PyTorch. Bästa modellen får 91,5 % rätt på testdatan',
      },
      {
        en: 'Calibrated confidence decides what to answer automatically: 82% of queries at 97.8% accuracy. The rest go to a human',
        sv: 'Kalibrerad säkerhet avgör vad som besvaras automatiskt: 82 % av frågorna med 97,8 % rätt. Resten går till en människa',
      },
      {
        en: 'Batching messages of similar length cut CPU training time 3×. Served with FastAPI at 0.8 ms median latency, tested in GitHub Actions',
        sv: 'Att lägga meddelanden med liknande längd i samma batch gjorde träningen på CPU 3 gånger snabbare. Körs med FastAPI på 0,8 ms medianlatens och testas i GitHub Actions',
      },
    ],
    stack: ['Python', 'PyTorch', 'FastAPI', 'pytest', 'GitHub Actions'],
    links: [code('https://github.com/mahdi475/banking-intent-classifier')],
  },
  {
    id: 'personal-server',
    title: 'Personal Server',
    year: { en: '2026', sv: '2026' },
    summary: {
      en: 'My own server, to practice what I study in network technology. A REST API runs on Ubuntu Server behind an Nginx reverse proxy, with a UFW firewall and SSH key login.',
      sv: 'Min egen server, för att öva på det jag läser inom nätverksteknik. Ett REST-API körs på Ubuntu Server bakom Nginx som reverse proxy, med UFW-brandvägg och inloggning med SSH-nyckel.',
    },
    highlights: [
      {
        en: 'JWT login with Argon2 password hashing. Each user only sees their own data in PostgreSQL',
        sv: 'JWT-inloggning med lösenord hashade med Argon2. Varje användare ser bara sin egen data i PostgreSQL',
      },
      {
        en: 'Runs as a systemd service that restarts by itself. A /health endpoint returns 503 when the database is down',
        sv: 'Körs som en systemd-tjänst som startar om sig själv. En /health-endpoint svarar 503 när databasen är nere',
      },
      {
        en: '12 pytest integration tests on a throwaway database, including forged tokens and users trying to read each other’s data',
        sv: '12 integrationstester i pytest mot en engångsdatabas, bland annat förfalskade tokens och användare som försöker läsa varandras data',
      },
    ],
    stack: ['Linux', 'Nginx', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'systemd'],
    links: [code('https://github.com/mahdi475/Personal-server')],
  },
  {
    id: 'chocolata',
    title: 'Chocolata',
    year: { en: '2025–2026', sv: '2025–2026' },
    summary: {
      en: 'A marketplace for chocolate with buyers, sellers and admins, built in a startup team of four.',
      sv: 'En marknadsplats för choklad med köpare, säljare och admins, byggd i ett startup-team på fyra personer.',
    },
    highlights: [
      {
        en: 'Access rules live in PostgreSQL with Row Level Security, so only sellers approved by an admin can list products',
        sv: 'Behörigheterna ligger i PostgreSQL med Row Level Security, så att bara säljare som en admin har godkänt kan lägga upp produkter',
      },
      {
        en: 'Deno edge functions send order emails and handle payment webhooks',
        sv: 'Edge functions i Deno skickar ordermejl och tar emot webhooks för betalningar',
      },
      {
        en: 'The main user flows are tested end to end with Playwright',
        sv: 'De viktigaste flödena testas från början till slut med Playwright',
      },
    ],
    stack: ['React', 'TypeScript', 'Redux Toolkit', 'Supabase', 'Playwright'],
    links: [live('https://chocolata-mvp-ksrb.vercel.app'), code('https://github.com/mahdi475/ChocolataMVP')],
  },
  {
    id: 'laliga-predictor',
    title: 'La Liga Match Predictor',
    year: { en: '2026', sv: '2026' },
    summary: {
      en: 'Predicts home win, draw or away win in La Liga from both teams’ form over their last 5 matches.',
      sv: 'Förutsäger hemmavinst, oavgjort eller bortavinst i La Liga utifrån båda lagens form de senaste 5 matcherna.',
    },
    highlights: [
      {
        en: 'Only uses what is known before kick-off, to avoid data leakage, and splits the data by time',
        sv: 'Använder bara det som är känt före avspark, för att undvika dataläckage, och delar upp datan efter tid',
      },
      {
        en: 'A decision tree tuned with 5-fold cross-validation got 45.9% on the test set, against 55% for Bet365’s favourite',
        sv: 'Ett beslutsträd som justerats med 5-faldig korsvalidering fick 45,9 % rätt på testdatan, mot 55 % för Bet365:s favorit',
      },
    ],
    stack: ['R', 'rpart', 'ggplot2'],
    links: [code('https://github.com/mahdi475/laliga-match-predictor')],
  },
  {
    id: 'parkour-runner',
    title: 'Parkour Runner 3D',
    year: { en: '2025', sv: '2025' },
    summary: {
      en: 'A 3D platformer made in Unity as a team project. Run, jump and dash through a low-poly world before the timer runs out.',
      sv: 'Ett 3D-plattformsspel gjort i Unity som ett teamprojekt. Spring, hoppa och dasha genom en low-poly-värld innan tiden tar slut.',
    },
    highlights: [
      {
        en: 'I built the start and pause menus with gamepad support. Pausing freezes game time with timeScale',
        sv: 'Jag byggde start- och pausmenyn med stöd för handkontroll. När man pausar fryses speltiden med timeScale',
      },
      {
        en: 'Co-built the physics controller: dashing, variable jump height, coyote time and jump buffering',
        sv: 'Var med och byggde fysiken för spelaren: dash, variabel hopphöjd, coyote time och jump buffering',
      },
      {
        en: 'We worked in sprints planned on Trello, and playtested the whole game at each sprint review',
        sv: 'Vi jobbade i sprintar som planerades i Trello och speltestade hela spelet vid varje sprint review',
      },
    ],
    stack: ['C#', 'Unity', 'Trello'],
    links: [code('https://github.com/mahdi475/3DUnityGame')],
  },
];

export const jobs: Job[] = [
  {
    role: { en: 'Freelance Web Developer', sv: 'Frilansande webbutvecklare' },
    company: { en: 'Self-employed', sv: 'Egenföretagare' },
    place: { en: 'Remote', sv: 'På distans' },
    dates: { en: 'Jan 2025 – Jun 2026', sv: 'jan 2025 – jun 2026' },
    highlights: [
      {
        en: 'Built 3 client websites in a team of two: a restaurant, a taxi company and a football academy',
        sv: 'Byggde 3 webbplatser åt kunder i ett team på två: en restaurang, ett taxibolag och en fotbollsakademi',
      },
      {
        en: 'Suggested testing the taxi site with real customers, not just staff. Their bookings found bugs we had missed',
        sv: 'Föreslog att vi skulle testa taxisidan med riktiga kunder, inte bara personalen. Deras bokningar hittade buggar som vi hade missat',
      },
      {
        en: 'Interviewed clients to find out what they needed, and changed designs quickly when their needs changed',
        sv: 'Intervjuade kunderna för att ta reda på vad de behövde, och ändrade designen snabbt när behoven ändrades',
      },
    ],
    links: [
      { label: { en: 'Restaurant', sv: 'Restaurang' }, href: 'https://mathornan.vercel.app/' },
      { label: { en: 'Taxi company', sv: 'Taxibolag' }, href: 'https://www.eurotaxias.no/' },
      { label: { en: 'Football academy', sv: 'Fotbollsakademi' }, href: 'https://ugandafootballacademy.lovable.app/' },
    ],
  },
  {
    role: { en: 'IT Application Manager', sv: 'IT Application Manager' },
    company: { en: 'Crew 4 You Sweden AB', sv: 'Crew 4 You Sweden AB' },
    place: { en: 'Sweden', sv: 'Sverige' },
    dates: { en: 'Mar 2026 – Jul 2026', sv: 'mar 2026 – jul 2026' },
    summary: {
      en: 'Crew 4 You is a staffing agency with more than 1,600 employees.',
      sv: 'Crew 4 You är ett bemanningsföretag med över 1 600 anställda.',
    },
    highlights: [
      {
        en: 'Maintained the company’s WordPress website, adding new pages and keeping content up to date',
        sv: 'Skötte företagets WordPress-webbplats, lade till nya sidor och höll innehållet uppdaterat',
      },
      {
        en: 'Set up and managed Google Business Profiles for their offices',
        sv: 'Satte upp och skötte Google Business-profiler för deras kontor',
      },
      {
        en: 'Helped the team plan a new internal app',
        sv: 'Var med och planerade en ny intern app tillsammans med teamet',
      },
    ],
  },
  {
    role: { en: 'Event Technician (part-time)', sv: 'Eventtekniker (extrajobb)' },
    company: { en: 'ISCEN Möten AB', sv: 'ISCEN Möten AB' },
    place: { en: 'Sweden', sv: 'Sverige' },
    dates: { en: 'Jun 2021 – Aug 2026', sv: 'jun 2021 – aug 2026' },
    highlights: [
      {
        en: 'Installed and troubleshot LED screen hardware at large events like Way Out West, often under time pressure',
        sv: 'Installerade och felsökte LED-skärmar på stora evenemang som Way Out West, ofta under tidspress',
      },
      {
        en: 'Trained 3 new colleagues in screen installation with clear, step-by-step instructions',
        sv: 'Lärde upp 3 nya kollegor i skärminstallation med tydliga instruktioner steg för steg',
      },
    ],
  },
];

export const otherWork: Text = {
  en: 'I have also worked part-time as a youth boxing coach and in elderly care.',
  sv: 'Jag har också jobbat extra som boxningstränare för ungdomar och inom äldreomsorgen.',
};

export const schools: School[] = [
  {
    name: { en: 'University West', sv: 'Högskolan Väst' },
    place: { en: 'Trollhättan, Sweden', sv: 'Trollhättan' },
    program: {
      en: 'BSc in Computer Engineering, Programming and Network Technology',
      sv: 'Datateknik, inriktning programmering och nätverksteknik',
    },
    dates: { en: 'Sep 2024 – Jun 2027', sv: 'sep 2024 – jun 2027' },
  },
  {
    name: { en: 'Universidad Carlos III de Madrid (UC3M)', sv: 'Universidad Carlos III de Madrid (UC3M)' },
    place: { en: 'Madrid, Spain', sv: 'Madrid, Spanien' },
    program: {
      en: 'Erasmus+ exchange: Software Engineering, Databases, Introduction to Data Science',
      sv: 'Erasmus+-utbyte: Software Engineering, Databases, Introduction to Data Science',
    },
    dates: { en: 'Sep 2026 – Jan 2027', sv: 'sep 2026 – jan 2027' },
  },
];

export const skills: SkillGroup[] = [
  {
    label: { en: 'Programming', sv: 'Programmering' },
    items: {
      en: 'Python, C++, C#, TypeScript, SQL, R, HTML/CSS',
      sv: 'Python, C++, C#, TypeScript, SQL, R, HTML/CSS',
    },
  },
  {
    label: { en: 'Frameworks', sv: 'Ramverk' },
    items: {
      en: 'PyTorch, FastAPI, SQLAlchemy, React, Redux Toolkit, Unity',
      sv: 'PyTorch, FastAPI, SQLAlchemy, React, Redux Toolkit, Unity',
    },
  },
  {
    label: { en: 'Tools', sv: 'Verktyg' },
    items: {
      en: 'Linux, Git, GitHub Actions, Nginx, systemd, PostgreSQL, Supabase, pytest, Playwright',
      sv: 'Linux, Git, GitHub Actions, Nginx, systemd, PostgreSQL, Supabase, pytest, Playwright',
    },
  },
  {
    label: { en: 'Certificate', sv: 'Certifikat' },
    items: {
      en: 'Cisco CCNA1: Introduction to Networks',
      sv: 'Cisco CCNA1: Introduction to Networks',
    },
  },
  {
    label: { en: 'Languages', sv: 'Språk' },
    items: {
      en: 'English (C1), Swedish (native-level), Farsi and Dari (native), Norwegian (B1)',
      sv: 'Engelska (C1), svenska (modersmålsnivå), farsi och dari (modersmål), norska (B1)',
    },
  },
];

export const contactText: Text = {
  en: 'Feel free to get in touch about internships, jobs or projects.',
  sv: 'Hör gärna av dig om praktik, jobb eller projekt.',
};
