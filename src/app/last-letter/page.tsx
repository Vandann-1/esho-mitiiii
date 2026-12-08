import FinalLetter from "@/components/FinalLetter";
import { ChapterFooterNav, PageTransition } from "@/components/Navigation";

export default function LastLetterPage() {
  return (
    <main className="min-h-screen bg-cream pb-8">
      <PageTransition>
        <FinalLetter />
        <div className="px-4 sm:px-6">
          <ChapterFooterNav
            prevHref="/gift"
            prevLabel="Back to Your Gift"
            nextHref="/"
            nextLabel="Return to Hello Panda 🐼"
          />
        </div>
      </PageTransition>
    </main>
  );
}
