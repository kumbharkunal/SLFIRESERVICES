import { Contact } from "@/components/sections/Contact";
import { Equipment } from "@/components/sections/Equipment";
import { Faq } from "@/components/sections/Faq";
import { FireClassExplorer } from "@/components/sections/FireClassExplorer";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { Reviews } from "@/components/sections/Reviews";
import { Sectors } from "@/components/sections/Sectors";
import { Systems } from "@/components/sections/Systems";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { Why } from "@/components/sections/Why";
import { Work } from "@/components/sections/Work";
import { Shell } from "@/components/shell/Shell";

// The whole homepage is prerendered; this fails the build if anything ever makes it dynamic.
export const ensureStatic = "navigation";

export default function Home() {
  return (
    <Shell>
      <main id="main">
        <Hero />
        <TrustStrip />
        <Systems />
        <Equipment />
        <FireClassExplorer />
        <Process />
        <Sectors />
        <Work />
        <Why />
        <Reviews />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </Shell>
  );
}
