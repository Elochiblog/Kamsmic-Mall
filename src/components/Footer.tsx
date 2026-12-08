import Link from "next/link";
import { site, telLink, whatsappLink } from "@/content/site";

const socialLabels: Record<string, string> = {
  facebook: "Facebook",
  instagram: "Instagram",
  tiktok: "TikTok",
  youtube: "YouTube",
};

export function Footer() {
  const socials = Object.entries(site.social).filter(([, url]) => url);

  return (
    <footer className="bg-cocoa text-white/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <p className="font-display text-3xl font-extrabold tracking-tight text-white">
            Kamsmic <span className="text-gold">Mall</span>
          </p>
          <address className="mt-4 not-italic leading-relaxed">
            {site.address.line1}
            <br />
            {site.address.line2}
            <br />
            {site.address.city}, {site.address.state}
          </address>
        </div>

        <div>
          <p className="font-semibold text-white">Contact us</p>
          <ul className="mt-3 space-y-2">
            <li>
              Call/WhatsApp:{" "}
              <a href={telLink()} className="whitespace-nowrap text-white hover:text-gold">
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              Email:{" "}
              <a href={`mailto:${site.email}`} className="text-white hover:text-gold">
                {site.email}
              </a>
            </li>
            <li>
              <a href={whatsappLink()} className="hover:text-white">
                Chat with us on WhatsApp
              </a>
            </li>
            <li>Inspections: {site.inspectionHours}</li>
          </ul>
        </div>

        <div>
          <p className="font-semibold text-white">Follow</p>
          <ul className="mt-3 space-y-2">
            {socials.map(([name, url]) => (
              <li key={name}>
                <a href={url} className="hover:text-white" rel="noopener" target="_blank">
                  {socialLabels[name] ?? name}
                </a>
              </li>
            ))}
            <li>
              <Link href="/blog" className="hover:text-white">
                Blog
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-sm text-white/60 md:flex-row md:justify-between">
          <p>Managed by {site.manager.name}. Pay only into the company&apos;s official account.</p>
          <p>
            <Link href="/privacy" className="hover:text-white">
              Privacy
            </Link>
            <span className="mx-2">/</span>© {new Date().getFullYear()} {site.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
