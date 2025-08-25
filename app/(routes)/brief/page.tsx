"use client";
import { useState } from "react";

export default function BriefPage(){
  const [status, setStatus] = useState<null | string>(null);
  async function submit(e: React.FormEvent<HTMLFormElement>){
    e.preventDefault();
    setStatus("Sending...");
    const fd = new FormData(e.currentTarget);
    const res = await fetch("/api/brief", { method:"POST", body: fd });
    if(res.ok){ setStatus("Sent. We'll be in touch shortly."); e.currentTarget.reset(); }
    else { const j = await res.json().catch(()=>({message:"Error"})); setStatus(j.message || "Failed"); }
  }
  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-2xl font-bold">Send a Casting Brief</h1>
      <form onSubmit={submit} className="mt-4 grid gap-3">
        <input name="project" placeholder="Project Title" className="mr-input" required />
        <textarea name="roles" placeholder="Roles required" className="mr-input" required />
        <input name="dates" placeholder="Dates (e.g. 12–16 Oct)" className="mr-input" />
        <input name="location" placeholder="Location(s)" className="mr-input" />
        <input name="budget" placeholder="Budget band" className="mr-input" />
        <select name="region" className="mr-input" required>
          <option value="">Region</option>
          <option value="uk">UK</option>
          <option value="us">US</option>
          <option value="europe">Europe</option>
          <option value="africa">Africa</option>
        </select>
        <input name="name" placeholder="Your Name" className="mr-input" required />
        <input type="email" name="email" placeholder="Your Email" className="mr-input" required />
        <input name="phone" placeholder="Your Phone (optional)" className="mr-input" />
        <button className="mr-btn">Send Brief</button>
      </form>
      {status && <p className="mt-3 text-sm">{status}</p>}
    </div>
  );
}