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
  const project = String(form.get("project")||"");
  const roles = String(form.get("roles")||"");
  const dates = String(form.get("dates")||"");
  const location = String(form.get("location")||"");
  const budget = String(form.get("budget")||"");
  const name = String(form.get("name")||"");
  const email = String(form.get("email")||"");
  const phone = String(form.get("phone")||"");
  const region = String(form.get("region")||"").toLowerCase();

  const html = `
  <h2>Casting Brief</h2>
  <p><strong>Project:</strong> ${project}</p>
  <p><strong>Roles:</strong><br/>${roles.replace(/\n/g,'<br/>')}</p>
  <p><strong>Dates:</strong> ${dates}</p>
  <p><strong>Location:</strong> ${location}</p>
  <p><strong>Budget:</strong> ${budget}</p>
  <p><strong>Contact:</strong> ${name} — ${email} ${phone?(' / '+phone):''}</p>
  <p><strong>Region:</strong> ${region}</p>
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
    body: JSON.stringify({ from, to, subject: `New Casting Brief — ${project}`, html })
  });

  if(!r.ok){
    const j = await r.text();
    return NextResponse.json({message:"Failed to send", detail:j}, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}