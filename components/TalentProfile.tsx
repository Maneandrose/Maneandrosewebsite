import { Talent } from "@/lib/types";

export default function TalentProfile({ t }: { t: Talent }) {
  return (
    <article className="grid gap-8 md:grid-cols-[1fr,1.2fr]">
      <div>
        {t.mrPrimaryHeadshot?.url && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={t.mrPrimaryHeadshot.url} alt={t.title} className="rounded-2xl border shadow-sm" />
        )}
        {t.mrHeadshotsGallery?.length ? (
          <div className="mt-4 grid grid-cols-2 gap-3">
            {t.mrHeadshotsGallery.map((g, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={i} src={g.url} alt="" className="rounded-xl border" />
            ))}
          </div>
        ) : null}
      </div>
      <div>
        <h1 className="text-3xl font-bold">{t.title}</h1>
        {t.mrHeadline && <p className="mt-1 inline-block rounded-full bg-amber-300 px-2 py-1 text-sm">{t.mrHeadline}</p>}

        <section className="mt-4 rounded-2xl border p-4 shadow-sm bg-white">
          <h3 className="font-semibold">Stats</h3>
          <ul className="mt-2 grid grid-cols-2 text-sm">
            <li>Playing Age: {t.mrPlayingAgeMin}–{t.mrPlayingAgeMax}</li>
            {t.mrHeightCm ? <li>Height: {t.mrHeightCm} cm</li> : null}
            {t.mrLanguages?.length ? <li className="col-span-2">Languages: {t.mrLanguages.join(", ")}</li> : null}
            {t.mrAccents?.length ? <li className="col-span-2">Accents: {t.mrAccents.join(", ")}</li> : null}
            {t.mrLocations?.length ? <li className="col-span-2">Locations: {t.mrLocations.join(", ")}</li> : null}
            {t.mrSkills?.length ? <li className="col-span-2">Skills: {t.mrSkills.join(", ")}</li> : null}
          </ul>
        </section>

        <section className="mt-4 rounded-2xl border p-4 shadow-sm bg-white">
          <h3 className="font-semibold">Reels & Links</h3>
          <ul className="mt-2 list-disc pl-5">
            {t.mrShowreelUrls?.map((r, i) => (
              <li key={i}><a className="underline" href={r.url} target="_blank" rel="noopener">{r.label || "Showreel"}</a></li>
            ))}
            {t.mrSpotlightUrl ? <li><a className="underline" href={t.mrSpotlightUrl} target="_blank" rel="noopener">Spotlight</a></li> : null}
            {t.mrImdbUrl ? <li><a className="underline" href={t.mrImdbUrl} target="_blank" rel="noopener">IMDb</a></li> : null}
            {t.mrWebsiteUrl ? <li><a className="underline" href={t.mrWebsiteUrl} target="_blank" rel="noopener">Website</a></li> : null}
          </ul>
          {t.mrDownloadPack?.url ? <a className="mr-btn mt-3 inline-block" href={t.mrDownloadPack.url} target="_blank" rel="noopener">Download Pack</a> : null}
        </section>

        <section className="mt-4 rounded-2xl border p-4 shadow-sm bg-white">
          <h3 className="font-semibold">Contact Agent</h3>
          <p className="mt-2 text-sm">
            {t.mrRepEmail ? <>Email: <a className="underline" href={`mailto:${t.mrRepEmail}`}>{t.mrRepEmail}</a><br/></> : null}
            {t.mrRepPhone ? <>Phone: {t.mrRepPhone}</> : null}
          </p>
        </section>
      </div>
    </article>
  );
}