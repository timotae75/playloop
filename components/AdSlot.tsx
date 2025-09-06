export default function AdSlot({ id }: { id: string }) {
  // Placeholder before AdSense approval / script insertion
  return (
    <div
      id={id}
      className="w-full min-h-[90px] border border-dashed rounded flex items-center justify-center text-xs opacity-70"
      aria-label="Advertisement"
    >
      Ad Slot: {id}
    </div>
  );
}
