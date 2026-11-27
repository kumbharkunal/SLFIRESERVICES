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
import { Defer } from "@/components/shell/Defer";
import { Shell } from "@/components/shell/Shell";

// The whole homepage is prerendered; this fails the build if anything ever makes it dynamic.
export const ensureStatic = "navigation";

// Placeholder heights (px, phone / desktop) measured from the rendered sections. The trust strip stays
// outside <Defer>: its heat rim glows up into the hero, and containment would clip it.
export default function Home() {
  return (
    <Shell>
      <main id="main">
        <Hero />
        <TrustStrip />
        <Defer m={1872} d={1657}>
          <Systems />
        </Defer>
        <Defer m={1747} d={1275}>
          <Equipment />
        </Defer>
        <Defer m={1347} d={1046}>
          <FireClassExplorer />
        </Defer>
        <Defer m={2532} d={3240}>
          <Process />
        </Defer>
        <Defer m={1075} d={1156}>
          <Sectors />
        </Defer>
        <Defer m={1149} d={1182}>
          <Work />
        </Defer>
        <Defer m={1544} d={1111}>
          <Why />
        </Defer>
        <Defer m={1276} d={833}>
          <Reviews />
        </Defer>
        <Defer m={1277} d={1034}>
          <Faq />
        </Defer>
        <Defer m={1423} d={1019}>
          <Contact />
        </Defer>
      </main>
      <Defer m={930} d={662}>
        <Footer />
      </Defer>
    </Shell>
  );
}
