export interface LinkItem {
  label: string;
  href: string;
}

export interface MediaItem {
  /** Image, or an .mp4/.webm that will loop silently. */
  src: string;
  alt: string;
}

export interface Project {
  name: string;
  kind: string;
  href: string;
  /** Portrait picture, about 3:4. */
  image: string;
  /** Picture that is painted in on hover. */
  hoverImage: string;
  /** Small round logo. */
  badge: string;
  /** Color of the brush stroke on hover. */
  brush: string;
}

export type ServiceIconName = "search" | "answers" | "insight" | "followup" | "workshop" | "training" | "agents";

export interface Service {
  before: string;
  after: string;
  icon: ServiceIconName;
  note: string;
}

export interface Testimonial {
  headline: string;
  quote: string;
  name: string;
  role: string;
  photo: string;
}

export interface SiteContent {
  name: string;
  email: string;
  cta: string;
  headerNote: string;
  nav: LinkItem[];
  hero: { title: string; stickers: string[]; ribbon: string[] };
  manifesto: { label: string; text: string; stickers: string[] };
  showcase: MediaItem[];
  projects: { label: string; title: string; items: Project[]; end: { text: string; stickers: string[]; cta: string; href: string } };
  services: { label: string; title: string; items: Service[] };
  testimonials: { label: string; title: string; items: Testimonial[] };
  faq: { label: string; title: string; items: { question: string; answer: string }[] };
  contact: { lines: string[]; aside: string; details: (LinkItem & { text: string })[]; chips: LinkItem[] };
  footer: { title: string; links: LinkItem[]; external: LinkItem[]; signoff: [string, string]; place: [string, string] };
}
