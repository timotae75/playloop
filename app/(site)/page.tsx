import GameCard from "@/components/GameCard";
import AdSlot from "@/components/AdSlot";

const MOCK = [
  { slug: "endless-runner", title: "Endless Runner", thumb: "/og.jpg", tags: ["runner", "casual"] },
  { slug: "2048-lite", title: "2048 Lite", thumb: "/og.jpg", tags: ["puzzle"] },
  { slug: "click-tycoon", title: "Click Tycoon", thumb: "/og.jpg", tags: ["idle", "clicker"] },
];

export default function HomePage() {
  return (
    <div className="space-y-6">
      <section className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">PlayLoop</h1>
        <p className="text-sm opacity-80">Quick casual games. No installs.</p>
      </section>

      <AdSlot id="ad-slot-top" />

      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {MOCK.map((g) => (
          <GameCard key={g.slug} {...g} />
        ))}
      </section>

      <AdSlot id="ad-infeed" />
    </div>
  );
}
