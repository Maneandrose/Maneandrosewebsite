import { gqlFetch, QUERY_TALENT_LIST, QUERY_REGION_CREDITS } from "@/lib/wpgraphql";
import { normalizeRegion, REGION_LABEL } from "@/lib/regions";
import TalentGrid from "@/components/TalentGrid";
import TalentFilters from "@/components/TalentFilters";
import RegionHero from "@/components/RegionHero";
import type { Metadata } from "next";
import type { Region } from "@/lib/regions";
import type { Talent, CreditItem } from "@/lib/types";

type Props = { params: { region: string } , searchParams: { q?: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const region = normalizeRegion(params.region) || "uk";
  return { title: `Mane & Rose — ${REGION_LABEL[region as Region]}` };
}

export default async function RegionPage({ params, searchParams }: Props) {
  const region = normalizeRegion(params.region);
  if (!region) return <div className='mx-auto max-w-6xl px-4 py-10'><p>Invalid region.</p></div>;

  const data = await gqlFetch<{ talents: { nodes: Talent[] } }>(QUERY_TALENT_LIST, {
    region,
    search: searchParams.q || null,
    first: 48,
  });

  const credits = await gqlFetch<{ credits: { nodes: CreditItem[] } }>(QUERY_REGION_CREDITS, { region, first: 6 });

  return (
    <div>
      <RegionHero region={region} intro={`Our ${REGION_LABEL[region]} roster and recent credits.`} />
      <div className="mx-auto max-w-6xl px-4">
        <TalentFilters />
        <div className="mt-6">
          <TalentGrid items={data.talents?.nodes || []} />
        </div>

        <section className="mt-10">
          <h2 className="text-xl font-semibold">Credits</h2>
          <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {credits?.credits?.nodes?.map(c => (
              <a key={c.id} href={`/credits/${c.slug}`} className="block rounded-2xl border bg-white p-4 shadow-sm hover:shadow-md">
                <h3 className="font-semibold">{c.title}</h3>
                {c.excerpt ? <div className="prose prose-sm" dangerouslySetInnerHTML={{__html:c.excerpt}} /> : null}
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}