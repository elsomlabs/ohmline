import { Nav, Preloader, SmoothScroll } from "@/components/sites/ohmline/chrome";
import { Hero, Statement } from "@/components/sites/ohmline/hero";
import { Process, Tabs } from "@/components/sites/ohmline/process";
import { Categories, ClosingCta, Footer, LogoMarquee, Partners, Stories, Testimonials } from "@/components/sites/ohmline/showcase";
import s from "@/components/sites/ohmline/ohmline.module.css";

export default function OhmlinePage() {
  return (
    <div className={s.root}>
      <SmoothScroll />
      <Preloader />
      <Nav />
      <main>
        <Hero />
        <Statement />
        <Process />
        <Tabs />
        <LogoMarquee />
        <Testimonials />
        <Categories />
        <Stories />
        <Partners />
        <ClosingCta />
      </main>
      <Footer />
    </div>
  );
}

