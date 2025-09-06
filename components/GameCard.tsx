import Link from "next/link";

type Props = {
  slug: string;
  title: string;
  thumb: string;
  tags?: string[];
};

export default function GameCard({ slug, title, thumb, tags = [] }: Props) {
  return (
    <Link
      href={`/games/${slug}`}
      className="group rounded-xl border hover:shadow-sm transition overflow-hidden"
    >
      <div className="aspect-video bg-black/5 flex items-center justify-center">
        {/* Replace with next/image and real thumbnail */}
        <span className="text-xs opacity-60">{title} thumbnail</span>
      </div>
      <div className="p-3 space-y-1">
        <h3 className="font-semibold group-hover:underline">{title}</h3>
        <div className="flex gap-2 text-[11px] opacity-70">
          {tags.map((t) => (
            <span key={t} className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800">
              {t}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
