import type { Region } from "./regions";

export type Talent = {
  id: string;
  slug: string;
  title: string;
  mrHeadline?: string | null;
  mrPlayingAgeMin?: number | null;
  mrPlayingAgeMax?: number | null;
  mrPrimaryHeadshot?: { url: string } | null;
  mrHeadshotsGallery?: { url: string }[] | null;
  mrShowreelUrls?: { url: string; label?: string | null }[] | null;
  mrSpotlightUrl?: string | null;
  mrImdbUrl?: string | null;
  mrWebsiteUrl?: string | null;
  mrLanguages?: string[] | null;
  mrAccents?: string[] | null;
  mrLocations?: string[] | null;
  mrSkills?: string[] | null;
  mrDownloadPack?: { url: string } | null;
  mrRepEmail?: string | null;
  mrRepPhone?: string | null;
  mrRegion?: { nodes: { slug: Region; name: string }[] };
};

export type CreditItem = {
  id: string;
  slug: string;
  title: string;
  excerpt?: string;
  featuredImage?: { node: { sourceUrl: string } };
};