import type { Metadata } from "next";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How Kamsmic Shopping Mall uses the details you send through this website.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16 md:py-24">
      <h1 className="text-5xl md:text-6xl">Privacy</h1>
      <div className="prose-kamsmic mt-8">
        <p>
          This website is run by {site.manager.name} for {site.name}. This page explains what we do with the
          details you give us, in line with the Nigeria Data Protection Act 2023.
        </p>
        <h2>What we collect</h2>
        <p>
          When you send an enquiry we receive your name, phone number, the kind of business you run, the shop you
          want and any message you add. We also collect anonymous visit statistics to understand which pages are
          useful.
        </p>
        <h2>How we use it</h2>
        <p>
          We use your details only to reply to your enquiry, arrange inspections and handle your tenancy. We do not
          sell or share them with anyone outside the Kamsmic Mall team.
        </p>
        <h2>How long we keep it</h2>
        <p>
          We keep enquiries for up to two years, or for as long as you are a tenant. Ask us at any time to see,
          correct or delete your details by writing to <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </div>
    </div>
  );
}
