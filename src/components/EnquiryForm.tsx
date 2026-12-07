"use client";

import { useState } from "react";
import { enquiryOptions, whatsappLink } from "@/content/site";
import { trackLead } from "@/lib/track";
import { WhatsAppIcon } from "./Icons";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "mt-1.5 w-full rounded-md border border-line bg-white px-3.5 py-3 text-base text-cocoa placeholder:text-cocoa/40 transition-colors focus:border-cocoa focus:ring-2 focus:ring-gold/40 focus:outline-none";

export function EnquiryForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [waText, setWaText] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    const text = [
      `Hello, I'm ${data.name}. I'd like a shop at Kamsmic Shopping Mall.`,
      data.business && `Business: ${data.business}`,
      data.size && `Shop: ${data.size}`,
      data.message && `Note: ${data.message}`,
    ]
      .filter(Boolean)
      .join("\n");
    setWaText(text);

    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json()) as { ok: boolean; error?: string };
      if (!json.ok) {
        setStatus("error");
        setError(json.error ?? "The enquiry did not go through. Send it on WhatsApp instead.");
        return;
      }
      trackLead("enquiry_form");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
      setError("No connection. Send your enquiry on WhatsApp instead.");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-lg bg-white p-7 text-cocoa" role="status">
        <p className="font-display text-2xl font-extrabold tracking-tight md:text-3xl">Enquiry received</p>
        <p className="mt-3 text-cocoa/80">
          The leasing team will call or message you within one working day. For a faster reply, send the same
          details on WhatsApp now.
        </p>
        <a
          href={whatsappLink(waText)}
          onClick={() => trackLead("whatsapp_after_form")}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-whatsapp px-5 py-3 font-semibold text-white"
        >
          <WhatsAppIcon />
          Send on WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-xl bg-white p-6 text-cocoa shadow-2xl shadow-black/20 sm:p-8" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-semibold">
          Your name
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="block text-sm font-semibold">
          Phone or WhatsApp number
          <input name="phone" required type="tel" autoComplete="tel" inputMode="tel" className={field} />
        </label>
        <label className="block text-sm font-semibold">
          What do you sell?
          <input name="business" placeholder="e.g. phones and accessories" className={field} />
        </label>
        <label className="block text-sm font-semibold">
          Shop you want
          <select name="size" defaultValue="" className={field}>
            <option value="" disabled>
              Choose one
            </option>
            {enquiryOptions.shopSizes.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-semibold sm:col-span-2">
          Anything else? <span className="font-normal text-cocoa/60">(optional)</span>
          <textarea name="message" rows={3} className={field} />
        </label>
        {/* Spam trap: hidden from people and screen readers */}
        <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      </div>

      {status === "error" && (
        <p className="mt-4 rounded-md bg-brick/10 px-3.5 py-3 text-sm text-brick" role="alert">
          {error}{" "}
          <a href={whatsappLink(waText || undefined)} className="font-semibold underline">
            Open WhatsApp
          </a>
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="btn mt-6 w-full rounded-full bg-cocoa px-6 py-3.5 font-semibold text-white hover:bg-cocoa-soft disabled:opacity-60 sm:w-auto"
      >
        {status === "sending" ? "Sending…" : "Send enquiry"}
      </button>
    </form>
  );
}
