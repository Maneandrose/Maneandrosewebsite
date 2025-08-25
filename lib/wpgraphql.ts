export const WP_ENDPOINT = process.env.NEXT_PUBLIC_WP_GRAPHQL_ENDPOINT as string;

export async function gqlFetch<T>(query: string, variables?: Record<string, any>): Promise<T> {
  if (!WP_ENDPOINT) throw new Error("Missing NEXT_PUBLIC_WP_GRAPHQL_ENDPOINT");
  const res = await fetch(WP_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
    next: { revalidate: 60 },
  });
  if (!res.ok) throw new Error(`GraphQL HTTP ${res.status}`);
  const json = await res.json();
  if (json.errors) { console.error(json.errors); throw new Error("GraphQL errors"); }
  return json.data as T;
}

export const QUERY_TALENT_LIST = /* GraphQL */ `
  query TalentList($first:Int = 24, $region:String, $search:String) {
    talents: talents(where:{
      search: $search
      taxQuery: { taxArray:[{taxonomy: MR_REGION, terms: [$region], field: SLUG}] }
    }, first:$first) {
      nodes {
        id
        slug
        title
        mrHeadline
        mrPlayingAgeMin
        mrPlayingAgeMax
        mrPrimaryHeadshot { url: sourceUrl }
        mrLanguages
        mrAccents
        mrLocations
        mrSkills
        mrFeatured
        mrRegion { nodes { slug name } }
      }
    }
  }
`;

export const QUERY_TALENT_BY_SLUG = /* GraphQL */ `
  query TalentBySlug($slug:ID!) {
    talent(id:$slug, idType: SLUG) {
      id
      title
      slug
      content
      mrHeadline
      mrPrimaryHeadshot { url: sourceUrl }
      mrHeadshotsGallery { url: sourceUrl }
      mrShowreelUrls { url label }
      mrSpotlightUrl
      mrImdbUrl
      mrWebsiteUrl
      mrPlayingAgeMin
      mrPlayingAgeMax
      mrHeightCm
      mrAccents
      mrLanguages
      mrLocations
      mrSkills
      mrDownloadPack { url }
      mrRepEmail
      mrRepPhone
      mrRegion { nodes { slug name } }
    }
  }
`;

export const QUERY_REGION_CREDITS = /* GraphQL */ `
  query CreditsByRegion($region:String, $first:Int = 6) {
    credits(where:{ taxQuery: { taxArray:[{taxonomy: MR_REGION, terms: [$region], field: SLUG}] } }, first:$first) {
      nodes {
        id
        slug
        title
        excerpt
        featuredImage { node { sourceUrl } }
      }
    }
  }
`;