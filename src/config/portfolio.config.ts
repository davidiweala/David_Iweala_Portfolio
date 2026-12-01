export const portfolioConfig = {
  // Basic Information
  name: "David K. Iweala",
  title: "Infrastructure / DevOps Engineer",
  tagline: "Infrastructure engineer. Founder. Building for underserved markets.",
  description:
    "Cloud and infrastructure engineer (3+ years, fintech). Drove uptime from 65% to 99.2% at Zenith Bank, cut deployment time 40% via CI/CD at Tramango. AWS/GCP/Azure. Founder building a commuter carpooling platform and an AI precision-agriculture platform for Africa.",
  location: "Louisville, KY",
  timeZone: "America/New_York",
  availability: "Open to remote worldwide",

  // Contact Information
  email: "iwealadavid@gmail.com",
  resume: "/David_Iweala_Resume_General.pdf",

  // Social Media Links
  socialLinks: {
    facebook: "https://www.facebook.com/david.iweala/",
    twitter: "https://x.com/iwealadavidd",
    linkedin: "https://www.linkedin.com/in/david-iweala",
    external: "https://davidiweala.substack.com/",
    github: "https://github.com/davidiweala",
    researchgate: "https://www.researchgate.net/profile/David-Iweala",
  },

  // SEO Information
  seo: {
    ogImage: "https://iwealadavid.netlify.app/og-image.png",
    url: "https://iwealadavid.netlify.app",
    twitterHandle: "@iwealadavidd",
    google: "7eX_PguUotnmmDfqfJVQIVpiB6b6DVUhhPpgb-JOyzE",
    keywords: [
      "David Iweala",
      "David K. Iweala",
      "DevOps Engineer",
      "Infrastructure Engineer",
      "Cloud Engineer",
      "CI/CD",
      "AWS",
      "Kubernetes",
      "Terraform",
      "Fintech",
      "Agritech",
      "Precision Agriculture",
      "Founder",
      "Nigerian",
      "University of Louisville",
    ],
    authors: [
      {
        name: "David K. Iweala",
        url: "https://github.com/davidiweala",
      },
    ],
  },

  // About
  about: {
    bio: "Cloud and infrastructure engineer with 3+ years in fintech. I keep critical systems up, ship them faster, and now build products for markets where infrastructure is the missing piece: farming in Africa and daily commuting.",
    stats: [
      { value: "65% → 99.2%", label: "Mobile banking uptime at Zenith Bank" },
      { value: "~40%", label: "Faster deployment cycles at Tramango" },
      { value: "3+ yrs", label: "Fintech infrastructure" },
    ],
  },

  // Work experience
  experience: [
    {
      role: "Application Infrastructure Engineer",
      company: "Zenith Bank",
      metric: "65% → 99.2%",
      metricLabel: "mobile banking uptime",
      points: [
        "Raised mobile banking platform uptime from about 65% to 99.2%.",
        "Took part in the core banking migration to Oracle Flexcube for the eChannels applications.",
        "Led the migration of the mobile servers from Windows to Linux.",
        "Upgraded the mobile application framework to WildFly 20.",
      ],
      tags: ["Linux", "WildFly", "Oracle Flexcube", "Dynatrace", "Grafana"],
    },
    {
      role: "DevOps Engineer Intern",
      company: "Tramango",
      metric: "~40%",
      metricLabel: "shorter deployment cycle",
      points: [
        "Cut the deployment cycle by roughly 40% by building out CI/CD automation.",
      ],
      tags: ["CI/CD", "Docker", "Automation"],
    },
  ],

  // Ventures
  ventures: [
    {
      name: "Cultiva",
      kind: "AI precision-agriculture platform for Africa",
      description:
        "Crop recommendation, live data layer with fallback tiers, and a feasibility and farm-plan module, built on public climate and soil data.",
      tags: ["FastAPI", "scikit-learn", "NASA POWER", "SoilGrids"],
    },
    {
      name: "Commut",
      kind: "Commuter carpooling platform",
      description:
        "A carpooling platform for daily commuters, in active development.",
      tags: ["Web app", "Mobility"],
    },
  ],

  // Research
  research: [
    {
      title:
        "Development of an Application Programming Interface and Full-stack Web Application for Precision Agriculture",
      kind: "B.Eng. thesis",
      link: "https://www.researchgate.net/profile/David-Iweala",
    },
    {
      title:
        "Development of an IoT Based Data Acquisition and Automatic Irrigation System for Precision Agriculture",
      kind: "IEEE NIGERCON 2022, contributing author",
    },
  ],

  // Skills
  skills: [
    {
      group: "Languages & scripting",
      items: ["Python", "Bash"],
    },
    {
      group: "Cloud & DevOps",
      items: ["AWS", "GCP", "Azure", "Docker", "Kubernetes", "Terraform", "CI/CD", "Netlify"],
    },
    {
      group: "Systems & observability",
      items: ["Linux", "Windows Server", "Dynatrace", "Grafana"],
    },
  ],

  // Education
  education: [
    {
      degree: "M.Sc. Computer Science",
      institution: "University of Louisville",
      location: "Louisville, KY, USA",
      period: "2026 – 2027",
      description: "",
    },
    {
      degree: "B.Eng. Computer Engineering",
      institution: "Covenant University",
      location: "Ota, Ogun State, Nigeria",
      period: "2016 – 2021",
      description: "",
    },
  ],

  // Writing (Field Notes on Substack)
  writing: [
    {
      title: "The Mind, Innovation, and Building for Impact",
      description:
        "On what it actually takes to build something that matters.",
      link: "https://open.substack.com/pub/davidiweala/p/the-mind-innovation-and-building?r=2zpkax&utm_campaign=post&utm_medium=web",
    },
    {
      title: "How AI Could Transform Farming in Africa",
      description:
        "What the continent's farmers have always needed is not charity or pity.",
      link: "https://open.substack.com/pub/davidiweala/p/how-ai-could-transform-farming-in?r=2zpkax&utm_campaign=post-expanded-share&utm_medium=web",
    },
    {
      title: "What I've Learned Researching Agriculture",
      description:
        "Three years studying the gap between the technology we have and the farmers who need it most.",
      link: "https://open.substack.com/pub/davidiweala/p/what-ive-learned-researching-agriculture?r=2zpkax&utm_campaign=post&utm_medium=web&showWelcomeOnShare=true",
    },
    {
      title: "Why I Started Thinking About Agri-Tech",
      description:
        "Agriculture still faces major inefficiencies, especially in emerging markets.",
      link: "https://open.substack.com/pub/davidiweala/p/why-i-started-thinking-about-agri?r=2zpkax&utm_campaign=post&utm_medium=web",
    },
  ],

  support: {
    title: "Buy me a coffee",
    description: "Support the writing and the projects.",
    link: "https://buy.stripe.com/dRm28ka4U9NW6o4aaN2sM00",
  },
};
