import Link from "next/link";
import { Talent } from "@/lib/types";

export default function TalentCard({ t }: { t: Talent }) {
  return (
    <Link href={`/talent/${t.slug}`} className="block rounded-2xl border bg-white shadow-sm hover:shadow-md transition-shadow">
      {t.mrPrimaryHeadshot?.url && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={t.mrPrimaryHeadshot.url} alt={t.title} className="aspect-[3/4] w-full object-cover rounded-t-2xl" />
      )}
      <div className="p-3">
        <h3 className="text-lg font-semibold">{t.title}</h3>
        {t.mrHeadline && <p className="text-sm text-neutral-700">{t.mrHeadline}</p>}
      </div>
    </Link>
  );
}