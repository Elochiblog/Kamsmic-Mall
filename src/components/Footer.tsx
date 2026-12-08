import Link from "next/link";
import { site, whatsappLink } from "@/content/site";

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
              <a href={whatsappLink()} className="hover:text-white">
                WhatsApp {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`tel:${site.phoneDisplay.replace(/\s/g, "")}`} className="hover:text-white">
                Call {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-white">
                {site.email}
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
                <a href={url} className="capitalize hover:text-white" rel="noopener" target="_blank">
                  {name === "tiktok" ? "TikTok" : name === "youtube" ? "YouTube" : name}
                </a>
              </li>
            ))}
            <li>
              <Link href="/blog" className="hover:text-white">
                Blog and news
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-sm text-white/60 md:flex-row md:justify-between">
          <p>
            Managed by {site.manager.name}, {site.manager.rcNumber}. Pay only into the company&apos;s official account.
          </p>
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
