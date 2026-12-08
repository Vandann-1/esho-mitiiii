import GiftBox from "@/components/GiftBox";
import WishGarden from "@/components/WishGarden";
import MemoryWall from "@/components/MemoryWall";
import { ChapterFooterNav, PageTransition } from "@/components/Navigation";

export default function GiftPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blushbg via-softpink/30 to-cream pb-8">
      <PageTransition>
        <GiftBox>
          <WishGarden />
          <MemoryWall />
        </GiftBox>
        <div className="px-4 sm:px-6">
          <ChapterFooterNav
            prevHref="/realizations"
            prevLabel="Back to Realizations"
            nextHref="/last-letter"
            nextLabel="One Last Letter 💌"
          />
        </div>
      </PageTransition>
    </main>
  );
}
