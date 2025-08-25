import { gqlFetch, QUERY_TALENT_BY_SLUG } from "@/lib/wpgraphql";
import TalentProfile from "@/components/TalentProfile";
import type { Metadata } from "next";
import type { Talent } from "@/lib/types";

type Props = { params: { slug: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const data = await gqlFetch<{ talent: Talent }>(QUERY_TALENT_BY_SLUG, { slug: params.slug });
  return { title: `${data?.talent?.title || "Talent"} — Mane & Rose` };
}

export default async function TalentPage({ params }: Props) {
  const data = await gqlFetch<{ talent: Talent }>(QUERY_TALENT_BY_SLUG, { slug: params.slug });
  if (!data?.talent) return <div className='mx-auto max-w-6xl px-4 py-10'><p>Talent not found.</p></div>;
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <TalentProfile t={data.talent} />
    </div>
  );
}