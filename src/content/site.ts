import type { SiteContent } from "./types";

/** Every word and picture on the homepage. Change it here and the page follows. */

const BOOK_A_CHAT = "https://calendly.com/adam-adsalt/30min";

export const site: SiteContent = {
  name: "Adsalt Studios",
  email: "info@adsalt.ai",
  cta: "Let's talk",
  headerNote: "Free first chat, no sales pitch",
  nav: [
    { label: "What I do", href: "#services" },
    { label: "About", href: "#about" },
  ],
  hero: {
    title: "SOLO DOESN'T\nMEAN SMALL",
    stickers: ["Marketing studio", "For solo entrepreneurs", "AI know-how included"],
    ribbon: ["Experience at Google", "Amazon", "Deloitte", "Chase", "Capital One"],
  },
  manifesto: {
    label: "A bit about me",
    text: "I'm Adam, an AI product builder with experience at Google, Amazon, Deloitte, Chase and Capital One. Now I bring that know-how to businesses of one.",
    stickers: ["People come first", "Keep it simple", "Zero jargon"],
  },
  showcase: [
    { src: "/art/strip-shop.svg", alt: "A small shop on Main Street with an open sign in the window" },
    { src: "/art/strip-brand.svg", alt: "A brand sheet with a logo, letters and color swatches" },
    { src: "/art/strip-launch.svg", alt: "A salt shaker riding a rocket at launch" },
    { src: "/art/strip-hours.svg", alt: "A clock. Two days is crossed out and replaced with two hours" },
    { src: "/art/strip-loud.svg", alt: "A salt shaker with a megaphone" },
    { src: "/art/strip-less.svg", alt: "A receipt: data entry gone, follow-ups sent, reports done" },
  ],
  projects: {
    label: "Ready-made AI help",
    title: "Off the shelf",
    items: [
      { name: "AI Rank Booster", kind: "Get found when customers ask AI\u00a0·\u00a0$899", href: BOOK_A_CHAT, image: "/art/rank-1.svg", hoverImage: "/art/rank-2.svg", badge: "/art/badge-rank.svg", brush: "#305a72" },
      { name: "Onsite Guide", kind: "Instant answers, any time\u00a0·\u00a0$599", href: BOOK_A_CHAT, image: "/art/guide-1.svg", hoverImage: "/art/guide-2.svg", badge: "/art/badge-guide.svg", brush: "#1f3f51" },
      { name: "Customer Insight Engine", kind: "See patterns, make smarter moves\u00a0·\u00a0$499", href: BOOK_A_CHAT, image: "/art/insight-1.svg", hoverImage: "/art/insight-2.svg", badge: "/art/badge-insight.svg", brush: "#d7eafb" },
      { name: "Growth Autopilot", kind: "Follow-ups that send themselves\u00a0·\u00a0$899", href: BOOK_A_CHAT, image: "/art/growth-1.svg", hoverImage: "/art/growth-2.svg", badge: "/art/badge-growth.svg", brush: "#d7eafb" },
      { name: "Team AI Workshop", kind: "Live, online training\u00a0·\u00a0$1,499", href: BOOK_A_CHAT, image: "/art/workshop-1.svg", hoverImage: "/art/workshop-2.svg", badge: "/art/badge-workshop.svg", brush: "#d9b6a3" },
      { name: "Custom AI Training", kind: "On-site, built around you\u00a0·\u00a0$2,999", href: BOOK_A_CHAT, image: "/art/training-1.svg", hoverImage: "/art/training-2.svg", badge: "/art/badge-training.svg", brush: "#305a72" },
    ],
    end: {
      text: "We could keep going, but a chat is faster",
      stickers: ["30 minutes", "Totally free", "No sales pitch"],
      cta: "Book a free chat",
      href: BOOK_A_CHAT,
    },
  },
  services: {
    label: "What I do",
    title: "Here's my thing",
    items: [
      { before: "Marketing", after: "", icon: "marketing", note: "Get in front of the right people, and give them a reason to stick around." },
      { before: "Brand", after: "Identity", icon: "brand", note: "A name, look and voice that feel like you on your best day." },
      { before: "Go-to-market", after: "Launches", icon: "launch", note: "A clear plan for who it's for, what to say and how to open the doors." },
      { before: "AI", after: "Training", icon: "training", note: "Hands-on practice with the tools, using your own everyday work." },
      { before: "AI", after: "Workflows", icon: "agents", note: "The repeat work runs by itself, so you can get back to yours." },
    ],
  },
  testimonials: {
    label: "Kind words",
    title: "They said it",
    items: [
      {
        headline: "“Now takes about two hours with my AI workflow”",
        quote: "“A task that used to take me two days now takes about two hours with my AI workflow.”",
        name: "Graduate Student",
        role: "1-on-1 AI Workflow Session",
        photo: "/art/avatar-1.svg",
      },
      {
        headline: "“I’m going to bring Adsalt back”",
        quote: "“The Team AI Workshop was great - I’ll definitely use Gen-AI tools more and more effectively after today. I’m going to bring Adsalt back for Custom AI Training across my team!”",
        name: "Marketing Manager",
        role: "Gen-AI Business-Writing Workshop",
        photo: "/art/avatar-2.svg",
      },
      {
        headline: "“I left knowing exactly how to put Gen AI to work”",
        quote: "“Excellent prompt engineering and AI tool content and presentation. I left knowing exactly how to put Gen AI to work.”",
        name: "Project Manager",
        role: "Gen-AI Innovation Workshop",
        photo: "/art/avatar-3.svg",
      },
      {
        headline: "“Exceptional at cutting through ambiguity”",
        quote: "“Adam is exceptional at cutting through ambiguity—senior customer leaders trust him with their most ambitious goals.”",
        name: "Enterprise stakeholder",
        role: "JP Morgan Chase, about Adam",
        photo: "/art/avatar-4.svg",
      },
      {
        headline: "“Real results that wow the customer”",
        quote: "“He delivers real results that wow the customer.”",
        name: "Peer feedback",
        role: "Amazon, about Adam",
        photo: "/art/avatar-5.svg",
      },
      {
        headline: "“Building trust and delivering results”",
        quote: "“Adam excels at building trust and delivering results for his customers.”",
        name: "Manager feedback",
        role: "Amazon, about Adam",
        photo: "/art/avatar-6.svg",
      },
    ],
  },
  faq: {
    label: "FAQ",
    title: "Ask me anything",
    items: [
      { question: "So, what do you actually do?", answer: "Marketing, brand identity, go-to-market launches, AI training and AI workflows. In plain words: I help you look the part, get noticed and get your time back." },
      { question: "Who is this for?", answer: "Solo entrepreneurs. If you're the owner, the marketer and the one who takes out the trash, you're in the right place." },
      { question: "What makes you different?", answer: "I'm an AI product builder, not only a marketer. I've worked at Google, Amazon, Deloitte, Chase and Capital One, and I use what I learned there to help businesses of one." },
      { question: "Do I need to be good with tech?", answer: "Nope. If you can send an email, you're ready. I skip the jargon and show you each step in plain words." },
      { question: "How much does it cost?", answer: "The ready-made AI tools run from $499 to $899. The software behind them also has an ongoing price of $29 to $149 a month, billed separately by Flowgent. The Team AI Workshop is $1,499 and Custom AI Training is $2,999. For marketing, brand and launch work, let's talk first so the price fits the job." },
      { question: "Where do I start?", answer: "With a free 30-minute chat. Tell me what you're building and what's eating up your week. If I can help, I'll say how. If I can't, I'll say that too." },
      { question: "Okay, but why a salt shaker?", answer: "A little salt makes everything better, and you don't need much. I feel the same way about AI." },
    ],
  },
  contact: {
    lines: ["ready", "to get", "your name", "out there?"],
    aside: "or just say hello!",
    details: [
      { label: "Book a free 30-minute chat", text: "Pick a time that works", href: BOOK_A_CHAT },
      { label: "Send me a note", text: "info@adsalt.ai", href: "mailto:info@adsalt.ai" },
      { label: "Give me a ring", text: "(845) 323-5284", href: "tel:+18453235284" },
    ],
    chips: [],
  },
  footer: {
    title: "Let's revive the village",
    links: [
      { label: "What I do", href: "#services" },
      { label: "AI tools", href: "#work" },
      { label: "About", href: "#about" },
      { label: "Questions", href: "#faq" },
    ],
    external: [
      { label: "Book a chat", href: BOOK_A_CHAT },
      { label: "Call me", href: "tel:+18453235284" },
    ],
    signoff: ["Made for people", "doing it all solo."],
    place: ["People first,", "AI second."],
  },
};
