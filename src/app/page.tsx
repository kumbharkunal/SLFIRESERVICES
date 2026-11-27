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
import { Suspense, type ReactNode } from "react";

// Each section hydrates in its own Suspense boundary, so React can yield between them (shorter main-thread tasks).
const Island = ({ children }: { children: ReactNode }) => <Suspense>{children}</Suspense>;

// The whole homepage is prerendered; this fails the build if anything ever makes it dynamic.
export const ensureStatic = "navigation";

export default function Home() {
  return (
    <Shell>
      <main id="main">
        <Hero />
        <Island>
          <TrustStrip />
        </Island>
        <Island>
          <Systems />
        </Island>
        <Island>
          <Equipment />
        </Island>
        <Island>
          <FireClassExplorer />
        </Island>
        <Island>
          <Process />
        </Island>
        <Island>
          <Sectors />
        </Island>
        <Island>
          <Work />
        </Island>
        <Island>
          <Why />
        </Island>
        <Island>
          <Reviews />
        </Island>
        <Island>
          <Faq />
        </Island>
        <Island>
          <Contact />
        </Island>
      </main>
      <Island>
        <Footer />
      </Island>
    </Shell>
  );
}
