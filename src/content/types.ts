export interface LinkItem {
  label: string;
  href: string;
}

export interface Project {
  name: string;
  /** What the job was, in a few words. */
  kind: string;
  note: string;
  /** Wide screenshot or photo. Without one, the spot shows as clearly empty. */
  image?: string;
  alt?: string;
  /** Leave out if there is nowhere to send people. */
  href?: string;
}

export interface Work {
  projects: Project[];
  /** Portrait for the About section. The section works without one. */
  portrait?: { src: string; alt: string };
}

export interface SiteContent {
  name: string;
  email: string;
  cta: string;
  nav: LinkItem[];
  hero: { title: string; lead: string; proofLabel: string; proof: string[] };
  about: { label: string; text: string };
  services: { title: string; items: { name: string; note: string }[] };
  work: { title: string };
  testimonials: { title: string; items: { quote: string; name: string; role: string }[] };
  faq: { title: string; items: { question: string; answer: string }[] };
  contact: { title: string; aside: string; details: (LinkItem & { text: string })[] };
  footer: { title: string; links: LinkItem[]; external: LinkItem[]; signoff: string };
}
