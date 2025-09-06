import AdSlot from "@/components/AdSlot";
import Link from "next/link";

export default function GameDetail({ params }: { params: { slug: string } }) {
  const { slug } = params;

  return (
    <div className="space-y-6">
      <nav className="text-sm">
        <Link href="/" className="underline">← Back</Link>
      </nav>

      <header className="space-y-1">
        <h1 className="text-2xl font-bold capitalize">{slug.replace(/-/g, " ")}</h1>
        <p className="text-sm opacity-80">Use arrows / space to play. Mobile: tap.</p>
      </header>

      <AdSlot id="ad-slot-game-top" />

      {/* Game Canvas Placeholder */}
      <div className="aspect-video w-full rounded-lg border flex items-center justify-center">
        <span className="text-sm opacity-70">Game Canvas Placeholder</span>
      </div>

      <section>
        <h2 className="font-semibold mb-2">How to Play</h2>
        <ul className="list-disc pl-6 space-y-1 text-sm">
          <li>Survive as long as possible.</li>
          <li>Collect coins to increase your score.</li>
          <li>Press R to restart.</li>
        </ul>
      </section>

      <AdSlot id="ad-slot-game-bottom" />
    </div>
  );
}
