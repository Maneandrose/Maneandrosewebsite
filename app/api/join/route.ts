import { NextResponse } from "next/server";

function regionToEmail(region: string | null){
  switch((region||'').toLowerCase()){
    case 'uk': return process.env.EMAIL_UK;
    case 'us': return process.env.EMAIL_US;
    case 'europe': return process.env.EMAIL_EU;
    case 'africa': return process.env.EMAIL_AFRICA;
    default: return process.env.EMAIL_UK;
  }
}

export async function POST(req: Request){
  const form = await req.formData();
  const name = String(form.get("name")||"");
  const email = String(form.get("email")||"");
  const phone = String(form.get("phone")||"");
  const region = String(form.get("region")||"");
  const spotlight = String(form.get("spotlight")||"");
  const imdb = String(form.get("imdb")||"");
  const reel = String(form.get("reel")||"");
  const notes = String(form.get("notes")||"");

  const html = `
  <h2>Talent Submission</h2>
  <p><strong>Name:</strong> ${name}</p>
  <p><strong>Email:</strong> ${email}</p>
  <p><strong>Phone:</strong> ${phone}</p>
  <p><strong>Region:</strong> ${region}</p>
  <p><strong>Spotlight:</strong> ${spotlight}</p>
  <p><strong>IMDb:</strong> ${imdb}</p>
  <p><strong>Reel:</strong> ${reel}</p>
  <p><strong>Notes:</strong><br/>${notes.replace(/\n/g,'<br/>')}</p>
  `;

  const to = regionToEmail(region);
  const from = process.env.FORMS_FROM_EMAIL;
  const apiKey = process.env.RESEND_API_KEY;

  if(!to || !from || !apiKey){
    return NextResponse.json({message:"Email env vars not configured"}, { status: 500 });
  }

  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ from, to, subject: `New Talent Submission — ${name}`, html })
  });

  if(!r.ok){
    const j = await r.text();
    return NextResponse.json({message:"Failed to send", detail:j}, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}