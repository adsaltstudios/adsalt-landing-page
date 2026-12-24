import type { SiteContent } from "./types";

/** Every word on the homepage, apart from the projects, which are in work.ts. */

const BOOK_A_CHAT = "https://calendly.com/adam-adsalt/30min";

export const site: SiteContent = {
  name: "Adsalt Studios",
  email: "info@adsalt.ai",
  cta: "Let's talk",
  nav: [
    { label: "About", href: "#about" },
    { label: "What I do", href: "#services" },
    { label: "Work", href: "#work" },
  ],
  hero: {
    title: "Build what you were made to build.",
    lead: "Marketing, brand, launches and AI for solo entrepreneurs. You bring the idea. I help it reach the people it's for.",
    proofLabel: "Experience at",
    proof: ["Google", "Amazon", "Deloitte", "Chase", "Capital One"],
  },
  about: {
    label: "About",
    text: "I'm Adam, an AI product builder. I learned how big companies launch, market and use AI from the inside. Now I bring that know-how to businesses of one.",
  },
  services: {
    title: "What I do",
    items: [
      { name: "Marketing", note: "Get in front of the right people, and give them a reason to stick around." },
      { name: "Brand identity", note: "A name, look and voice that feel like you on your best day." },
      { name: "Go-to-market launches", note: "A clear plan for who it's for, what to say and how to open the doors." },
      { name: "AI training", note: "Hands-on practice with the tools, using your own everyday work." },
      { name: "AI workflows", note: "The repeat work runs by itself, so you can get back to yours." },
    ],
  },
  work: { title: "Selected work" },
  testimonials: {
    title: "Kind words",
    items: [
      { quote: "A task that used to take me two days now takes about two hours with my AI workflow.", name: "Graduate student", role: "1-on-1 AI workflow session" },
      { quote: "Excellent prompt engineering and AI tool content and presentation. I left knowing exactly how to put Gen AI to work.", name: "Project manager", role: "Gen-AI innovation workshop" },
      { quote: "Adam is exceptional at cutting through ambiguity—senior customer leaders trust him with their most ambitious goals.", name: "Enterprise stakeholder", role: "JP Morgan Chase, about Adam" },
      { quote: "He delivers real results that wow the customer.", name: "Peer feedback", role: "Amazon, about Adam" },
      { quote: "Adam excels at building trust and delivering results for his customers.", name: "Manager feedback", role: "Amazon, about Adam" },
    ],
  },
  faq: {
    title: "Good questions",
    items: [
      { question: "Who is this for?", answer: "Solo entrepreneurs. If you're the owner, the marketer and the one who takes out the trash, you're in the right place." },
      { question: "What makes you different?", answer: "I'm an AI product builder, not only a marketer. I've worked at Google, Amazon, Deloitte, Chase and Capital One, and I use what I learned there to help businesses of one." },
      { question: "Do I need to be good with tech?", answer: "Nope. If you can send an email, you're ready. I skip the jargon and show you each step in plain words." },
      { question: "How much does it cost?", answer: "It depends on the job, so let's talk first. The first 30-minute chat is free, and then we can find a price that fits the work." },
      { question: "Where do I start?", answer: "With a free 30-minute chat. Tell me what you're building and what's eating up your week. If I can help, I'll say how. If I can't, I'll say that too." },
    ],
  },
  contact: {
    title: "Tell me what you're building.",
    aside: "Or just say hello.",
    details: [
      { label: "Book a free 30-minute chat", text: "Pick a time that works", href: BOOK_A_CHAT },
      { label: "Send me a note", text: "info@adsalt.ai", href: "mailto:info@adsalt.ai" },
      { label: "Give me a ring", text: "(845) 323-5284", href: "tel:+18453235284" },
    ],
  },
  footer: {
    title: "Let's revive the village.",
    links: [
      { label: "About", href: "#about" },
      { label: "What I do", href: "#services" },
      { label: "Work", href: "#work" },
      { label: "Questions", href: "#faq" },
    ],
    external: [
      { label: "Book a chat", href: BOOK_A_CHAT },
      { label: "(845) 323-5284", href: "tel:+18453235284" },
    ],
    signoff: "People first, AI second.",
  },
};
