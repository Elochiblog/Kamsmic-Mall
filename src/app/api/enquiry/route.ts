import { site } from "@/content/site";

type Enquiry = {
  name?: string;
  phone?: string;
  business?: string;
  size?: string;
  message?: string;
  /** Hidden field. People never fill it in; spam bots do. */
  website?: string;
};

const clean = (value: unknown, max = 500) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/**
 * Receives the enquiry form and emails it to the leasing team with Resend.
 * Without RESEND_API_KEY it still answers "ok" with emailed: false, and the
 * visitor is sent on to WhatsApp instead, so no lead is lost.
 */
export async function POST(request: Request) {
  let body: Enquiry;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "The form data could not be read." }, { status: 400 });
  }

  if (clean(body.website)) {
    return Response.json({ ok: true, emailed: false });
  }

  const enquiry = {
    name: clean(body.name, 120),
    phone: clean(body.phone, 30),
    business: clean(body.business, 120),
    size: clean(body.size, 60),
    message: clean(body.message, 1500),
  };

  if (!enquiry.name || enquiry.phone.replace(/\D/g, "").length < 7) {
    return Response.json(
      { ok: false, error: "Enter your name and a phone number we can reach you on." },
      { status: 422 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL || site.email;
  const from = process.env.ENQUIRY_FROM_EMAIL || `Kamsmic Website <website@${site.domain}>`;

  if (!apiKey) {
    return Response.json({ ok: true, emailed: false });
  }

  const rows = [
    ["Name", enquiry.name],
    ["Phone", enquiry.phone],
    ["Business", enquiry.business || "Not given"],
    ["Shop wanted", enquiry.size || "Not given"],
    ["Message", enquiry.message || "None"],
  ];

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      subject: `New shop enquiry: ${enquiry.name} (${enquiry.size || "size not given"})`,
      text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
      html: `<h2>New shop enquiry from kamsmicmall.com</h2><table>${rows
        .map(([k, v]) => `<tr><td><strong>${k}</strong></td><td>${escapeHtml(v)}</td></tr>`)
        .join("")}</table>`,
    }),
  });

  if (!res.ok) {
    console.error("Resend error", res.status, await res.text());
    return Response.json({ ok: true, emailed: false });
  }

  return Response.json({ ok: true, emailed: true });
}
