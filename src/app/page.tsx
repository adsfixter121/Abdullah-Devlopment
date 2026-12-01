import { Navbar } from "@/components/sections/navbar";
import { Hero } from "@/components/sections/hero";
import { Clients } from "@/components/sections/clients";
import { About } from "@/components/sections/about";
import { Work } from "@/components/sections/work";
import { Showcase } from "@/components/sections/showcase";
import { Services } from "@/components/sections/services";
import { Toolkit } from "@/components/sections/toolkit";
import { Process } from "@/components/sections/process";
import { Testimonials } from "@/components/sections/testimonials";
import { Faq } from "@/components/sections/faq";
import { Insights } from "@/components/sections/insights";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-inverse focus:px-5 focus:py-3 focus:text-on-inverse"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Clients />
        <About />
        <Work />
        <Showcase />
        <Services />
        <Toolkit />
        <Process />
        <Testimonials />
        <Faq />
        <Insights />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
