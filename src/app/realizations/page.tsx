import RealizationCards from "@/components/RealizationCards";
import PromiseTimeline from "@/components/PromiseTimeline";
import { ChapterFooterNav, PageTransition } from "@/components/Navigation";

export default function RealizationsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blushbg via-cream/70 to-softpink/35 pb-8">
      <PageTransition>
        <RealizationCards />
        <PromiseTimeline />
        <div className="px-4 sm:px-6">
          <ChapterFooterNav
            prevHref="/sorry"
            prevLabel="Back to Apology"
            nextHref="/gift"
            nextLabel="A Little Gift For You 🎁"
          />
        </div>
      </PageTransition>
    </main>
  );
}
