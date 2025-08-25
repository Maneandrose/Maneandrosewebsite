"use client";
import { useState } from "react";

export default function JoinPage(){
  const [status, setStatus] = useState<null | string>(null);
  async function submit(e: React.FormEvent<HTMLFormElement>){
    e.preventDefault();
    setStatus("Sending...");
    const fd = new FormData(e.currentTarget);
    const res = await fetch("/api/join", { method:"POST", body: fd });
    if(res.ok){ setStatus("Submitted. We'll review your materials."); e.currentTarget.reset(); }
    else { const j = await res.json().catch(()=>({message:"Error"})); setStatus(j.message || "Failed"); }
  }
  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-2xl font-bold">Join Mane & Rose</h1>
      <form onSubmit={submit} className="mt-4 grid gap-3">
        <input name="name" placeholder="Your Name" className="mr-input" required />
        <input type="email" name="email" placeholder="Your Email" className="mr-input" required />
        <input name="phone" placeholder="Your Phone (optional)" className="mr-input" />
        <input name="region" placeholder="Region (uk/us/europe/africa)" className="mr-input" required />
        <input name="spotlight" placeholder="Spotlight URL" className="mr-input" />
        <input name="imdb" placeholder="IMDb URL" className="mr-input" />
        <input name="reel" placeholder="Showreel URL" className="mr-input" />
        <textarea name="notes" placeholder="Notes" className="mr-input" />
        <button className="mr-btn">Submit</button>
      </form>
      {status && <p className="mt-3 text-sm">{status}</p>}
    </div>
  );
}