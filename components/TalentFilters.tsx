"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { REGIONS, REGION_LABEL } from "@/lib/regions";
import { useState, useEffect } from "react";

export default function TalentFilters() {
  const router = useRouter();
  const params = useSearchParams();

  const [region, setRegion] = useState(params.get("region") || "");
  const [q, setQ] = useState(params.get("q") || "");

  useEffect(() => {
    setRegion(params.get("region") || "");
    setQ(params.get("q") || "");
  }, [params]);

  function apply() {
    const usp = new URLSearchParams();
    if (region) usp.set("region", region);
    if (q) usp.set("q", q);
    router.push(`?${usp.toString()}`);
  }

  return (
    <div className="rounded-2xl border bg-white p-4 shadow-sm flex flex-wrap gap-3 items-end">
      <div>
        <label className="block text-xs font-medium">Search</label>
        <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Name, skill, language..." className="mr-input" />
      </div>
      <div>
        <label className="block text-xs font-medium">Region</label>
        <select value={region} onChange={e=>setRegion(e.target.value)} className="mr-input">
          <option value="">All</option>
          {REGIONS.map(r=> <option key={r} value={r}>{REGION_LABEL[r]}</option>)}
        </select>
      </div>
      <button onClick={apply} className="mr-btn">Filter</button>
    </div>
  );
}