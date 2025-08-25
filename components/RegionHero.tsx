import { REGION_LABEL, Region } from "@/lib/regions";

export default function RegionHero({ region, title, intro }: { region: Region; title?: string; intro?: string }) {
  return (
    <section className="mb-6 border-b bg-neutral-50">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <span className="inline-block rounded-full bg-black px-2 py-1 text-xs font-semibold text-white">{REGION_LABEL[region]}</span>
        <h1 className="mt-3 text-3xl font-bold">{title || `Mane & Rose — ${REGION_LABEL[region]}`}</h1>
        {intro ? <p className="mt-2 max-w-2xl text-neutral-700">{intro}</p> : null}
      </div>
    </section>
  );
}