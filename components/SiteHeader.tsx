import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="py-4 flex items-center justify-between">
      <Link href="/" className="font-bold text-xl">PlayLoop</Link>
      <nav className="flex items-center gap-4 text-sm">
        <Link href="/" className="hover:underline">Home</Link>
        <Link href="/policy" className="hover:underline">Policy</Link>
        <Link href="/contact" className="hover:underline">Contact</Link>
      </nav>
    </header>
  );
}
