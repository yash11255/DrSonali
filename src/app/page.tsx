import { Experience } from "@/components/providers/Experience";
import { Navigation } from "@/components/sections/Navigation";
import { Hero } from "@/components/sections/Hero";
import { Approach } from "@/components/sections/Approach";
import { Philosophy } from "@/components/sections/Philosophy";
import { About } from "@/components/sections/About";
import { Expertise } from "@/components/sections/Expertise";
import { Journal } from "@/components/sections/Journal";
import { Journey } from "@/components/sections/Journey";
import { ConsultationCTA } from "@/components/sections/ConsultationCTA";
import { Testimonial } from "@/components/sections/Testimonial";
import { Visit } from "@/components/sections/Visit";
import { Instagram } from "@/components/sections/Instagram";
import { ReachOut } from "@/components/sections/ReachOut";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <Experience>
      <Navigation />
      <main>
        <Hero />
        <Instagram />
        <ReachOut />
        <Expertise />
        <Approach />
        <Philosophy />
        <About />
        <Testimonial />
        <Journey />
        <Journal />
        <Visit />
        <ConsultationCTA />
      </main>
      <Footer />
    </Experience>
  );
}
