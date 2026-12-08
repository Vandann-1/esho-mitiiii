import SorryAnimation from "@/components/SorryAnimation";
import ApologyLetter from "@/components/ApologyLetter";
import { ChapterFooterNav, PageTransition } from "@/components/Navigation";

export default function SorryPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blushbg via-softpink/35 to-cream pb-8">
      <PageTransition>
        <SorryAnimation />
        <ApologyLetter />
        <div className="px-4 sm:px-6">
          <ChapterFooterNav
            prevHref="/"
            prevLabel="Back to Hello Panda"
            nextHref="/realizations"
            nextLabel="What I Finally Understood 🌙"
          />
        </div>
      </PageTransition>
    </main>
  );
}
