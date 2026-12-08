import PandaHero from "@/components/PandaHero";
import { PageTransition } from "@/components/Navigation";

export default function HomePage() {
  return (
    <main>
      <PageTransition>
        <PandaHero />
      </PageTransition>
    </main>
  );
}
