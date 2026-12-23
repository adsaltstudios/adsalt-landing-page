import { useCallback, useEffect, useRef, useState } from "react";
import { ContactPanel } from "@/components/studio/ContactPanel";
import { Faq } from "@/components/studio/Faq";
import { Footer } from "@/components/studio/Footer";
import { Header } from "@/components/studio/Header";
import { Hero } from "@/components/studio/Hero";
import { Loader } from "@/components/studio/Loader";
import { Manifesto } from "@/components/studio/Manifesto";
import { Projects } from "@/components/studio/Projects";
import { Services } from "@/components/studio/Services";
import { Showcase } from "@/components/studio/Showcase";
import { Testimonials } from "@/components/studio/Testimonials";
import { useSmoothScroll } from "@/hooks/use-smooth-scroll";
import { prefersReducedMotion } from "@/lib/motion";
import "@/styles/studio.css";

const Index = () => {
  const [loading, setLoading] = useState(() => !prefersReducedMotion());
  const [contactOpen, setContactOpen] = useState(false);
  const openedFrom = useRef<HTMLElement | null>(null);
  const openContact = useCallback(() => {
    openedFrom.current = document.activeElement as HTMLElement | null;
    setContactOpen(true);
  }, []);
  const closeContact = useCallback(() => setContactOpen(false), []);
  // Closing the panel puts keyboard focus back on the button that opened it.
  useEffect(() => {
    if (!contactOpen) openedFrom.current?.focus({ preventScroll: true });
  }, [contactOpen]);
  useSmoothScroll(loading || contactOpen);

  return (
    <div className="studio">
      {loading && <Loader onDone={() => setLoading(false)} />}
      {/* While the contact panel is open, everything behind it is out of reach. */}
      <div {...(contactOpen ? { inert: "" } : {})}>
        <Header onContact={openContact} />
        <main>
          <Hero ready={!loading} />
          <Manifesto />
          <Showcase />
          <Projects />
          <Services />
          <Testimonials />
          <Faq />
        </main>
        <Footer onContact={openContact} />
      </div>
      <ContactPanel open={contactOpen} onClose={closeContact} />
    </div>
  );
};

export default Index;
