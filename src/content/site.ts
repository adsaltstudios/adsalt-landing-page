import type { SiteContent } from "./types";

/** Every word and picture on the homepage. Change it here and the page follows. */

const BOOK_A_CHAT = "https://calendly.com/adam-adsalt/30min";

export const site: SiteContent = {
  name: "Adsalt Studios",
  email: "info@adsalt.ai",
  cta: "Let's talk",
  headerNote: "Free first chat, no sales pitch",
  nav: [
    { label: "What we make", href: "#work" },
    { label: "About us", href: "#about" },
  ],
  hero: {
    title: "LESS BUSYWORK,\nMORE BUSINESS",
    stickers: ["Built for small business", "Simple AI tools", "No tech degree needed"],
    ribbon: ["People come first", "Keep it simple", "Move with meaning"],
  },
  manifesto: {
    label: "A bit about us",
    text: "We believe smart tools should do the boring stuff. That's why we build simple AI for small businesses, so you can save time, cut waste and get back to your people.",
    stickers: ["People come first", "Keep it simple", "Zero jargon"],
  },
  showcase: [
    { src: "/art/strip-shop.svg", alt: "A small shop on Main Street with an open sign in the window" },
    { src: "/art/strip-less.svg", alt: "A receipt: data entry gone, follow-ups sent, reports done" },
    { src: "/art/strip-pour.svg", alt: "A cheerful salt shaker pouring out salt" },
    { src: "/art/strip-hours.svg", alt: "A clock. Two days is crossed out and replaced with two hours" },
    { src: "/art/strip-crew.svg", alt: "Three salt shakers cheering" },
    { src: "/art/strip-simple.svg", alt: "The words: keep it simple" },
  ],
  projects: {
    label: "What we make",
    title: "The good stuff",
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
    label: "How we help",
    title: "This is what we do",
    items: [
      { before: "AI", after: "Search", icon: "search", note: "People ask AI where to go now. We help it send them to you." },
      { before: "Instant", after: "Answers", icon: "answers", note: "Customers get help on your website, even when you're closed." },
      { before: "Customer", after: "Insight", icon: "insight", note: "See who's coming back, who's slipping away and what to do next." },
      { before: "Follow-ups", after: "", icon: "followup", note: "The right message goes out on time, without you chasing it." },
      { before: "Team", after: "Workshops", icon: "workshop", note: "Hands-on practice your team can use the same day." },
      { before: "On-site", after: "Training", icon: "training", note: "We come to you and work on your real, everyday tasks." },
      { before: "Custom", after: "Agents", icon: "agents", note: "AI helpers built around the way your business already works." },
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
        role: "JP Morgan Chase, about our founder",
        photo: "/art/avatar-4.svg",
      },
      {
        headline: "“Real results that wow the customer”",
        quote: "“He delivers real results that wow the customer.”",
        name: "Peer feedback",
        role: "Amazon, about our founder",
        photo: "/art/avatar-5.svg",
      },
      {
        headline: "“Building trust and delivering results”",
        quote: "“Adam excels at building trust and delivering results for his customers.”",
        name: "Manager feedback",
        role: "Amazon, about our founder",
        photo: "/art/avatar-6.svg",
      },
    ],
  },
  faq: {
    label: "FAQ",
    title: "Ask us anything",
    items: [
      { question: "So, what do you actually do?", answer: "We build simple AI tools for small businesses and teach people how to use them. The goal is less time on busywork, less waste and more time with your customers." },
      { question: "Do I need to be good with tech?", answer: "Nope. If you can send an email, you're ready. We skip the jargon and show you each step in plain words." },
      { question: "How much does it cost?", answer: "Our tools run from $499 to $899. The Team AI Workshop is $1,499 and Custom AI Training is $2,999. The software behind the tools also has an ongoing price of $29 to $149 a month, billed separately by Flowgent." },
      { question: "Is my business too small for this?", answer: "Small is who we built this for. If you're answering the same questions, chasing the same follow-ups or typing up the same reports, there's time to win back." },
      { question: "What's the difference between the workshop and the training?", answer: "The Team AI Workshop is live and online, and gets your whole team started. Custom AI Training happens at your place. We dig into how you work and build AI helpers made for you." },
      { question: "What happens after we finish?", answer: "We stick around. The workshop comes with 30 days of support, and Custom AI Training comes with 3 months." },
      { question: "Where do I start?", answer: "With a free 30-minute chat. Tell us what's eating up your week. If we can help, we'll say how. If we can't, we'll say that too." },
      { question: "Okay, but why a salt shaker?", answer: "A little salt makes everything better, and you don't need much. We feel the same way about AI." },
    ],
  },
  contact: {
    lines: ["ready", "to work", "a little", "smarter?"],
    aside: "or just say hello!",
    details: [
      { label: "Book a free 30-minute chat", text: "Pick a time that works", href: BOOK_A_CHAT },
      { label: "Send us a note", text: "info@adsalt.ai", href: "mailto:info@adsalt.ai" },
      { label: "Give us a ring", text: "(845) 323-5284", href: "tel:+18453235284" },
    ],
    chips: [],
  },
  footer: {
    title: "Let's revive the village",
    links: [
      { label: "What we make", href: "#work" },
      { label: "How we help", href: "#services" },
      { label: "About us", href: "#about" },
      { label: "Questions", href: "#faq" },
    ],
    external: [
      { label: "Book a chat", href: BOOK_A_CHAT },
      { label: "Call us", href: "tel:+18453235284" },
    ],
    signoff: ["Made for Main Street.", "One shop at a time."],
    place: ["People first,", "AI second."],
  },
};
