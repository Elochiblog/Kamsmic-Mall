import Image from "next/image";
import {
  facilities,
  faqs,
  gallery,
  hero,
  highlights,
  pricing,
  shopTypes,
  site,
  steps,
  whatsappLink,
} from "@/content/site";
import { EnquiryForm } from "@/components/EnquiryForm";
import { PinIcon, WhatsAppIcon } from "@/components/Icons";

export default function Home() {
  const mapsSearch = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address.mapQuery)}`;
  const mapsEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(site.address.mapQuery)}&z=16&output=embed`;

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-cocoa text-white">
        <Image
          src={hero.image.src}
          alt={hero.image.alt}
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-cocoa/80 md:bg-transparent md:bg-gradient-to-r md:from-cocoa md:via-cocoa/80 md:to-cocoa/10" />
        <div className="mx-auto max-w-6xl px-5 pt-20 pb-28 md:pt-32 md:pb-40">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-semibold tracking-[0.14em] text-white/90 uppercase backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true" />
            Shops available · {site.address.city}
          </p>
          <h1 className="mt-6 max-w-[14ch] text-5xl sm:text-6xl md:text-7xl">{hero.heading}</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">{hero.body}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href={whatsappLink()}
              className="btn inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3.5 font-semibold text-cocoa shadow-lg shadow-black/20 hover:bg-gold-soft"
            >
              <WhatsAppIcon />
              Ask about a shop
            </a>
            <a
              href="#enquire"
              className="btn inline-flex items-center rounded-full border border-white/60 px-6 py-3.5 font-semibold hover:bg-white hover:text-cocoa"
            >
              Book an inspection
            </a>
          </div>
        </div>

        <div className="absolute right-0 bottom-0 bg-gold px-6 py-4 text-cocoa md:px-10 md:py-6">
          <p className="text-xs font-bold tracking-[0.14em] uppercase">{pricing.fromLabel}</p>
          <p className="mt-1 font-display text-4xl leading-none font-extrabold tracking-tight tabular-nums md:text-5xl">
            {pricing.fromPrice}
            {pricing.period && <span className="ml-2 text-xl font-bold">{pricing.period}</span>}
          </p>
        </div>
      </section>

      {/* Quick facts */}
      <section aria-label="Quick facts" className="bg-concrete">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-8 px-5 py-10 md:grid-cols-4">
          {highlights.map((h) => (
            <div key={h.value}>
              <dt className="font-display text-3xl font-extrabold tracking-tight text-brick md:text-4xl">{h.value}</dt>
              <dd className="mt-1 text-sm text-cocoa/75">{h.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Directory board */}
      <section id="shops" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <div className="max-w-2xl">
          <p className="eyebrow">Shops to let</p>
          <h2 className="mt-4 text-4xl md:text-5xl">Find your space</h2>
          <p className="mt-4 text-lg text-cocoa/80">
            Lock-up shops on the ground floor, more room upstairs, and an open hall for showrooms and offices.
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-md bg-cocoa text-white">
          <div className="hidden grid-cols-[8rem_1fr_8.5rem_8.5rem_10rem] gap-6 border-b border-white/15 px-7 py-3 text-sm text-white/55 md:grid">
            <span>Floor</span>
            <span>Space</span>
            <span>Size</span>
            <span>Price</span>
            <span className="sr-only">Enquire</span>
          </div>
          <ul>
            {shopTypes.map((s) => (
              <li
                key={`${s.floor}-${s.name}`}
                className="grid gap-x-6 gap-y-1 border-b border-white/10 px-6 py-6 last:border-0 md:grid-cols-[8rem_1fr_8.5rem_8.5rem_10rem] md:items-center md:px-7"
              >
                <span className="text-sm text-white/60">{s.floor}</span>
                <div>
                  <p className="font-display text-2xl font-bold tracking-tight text-gold md:text-[1.7rem]">{s.name}</p>
                  <p className="mt-1 text-sm text-white/70">Good for {s.goodFor}</p>
                </div>
                <span className="text-white/85">{s.size.startsWith("TODO") ? "Size on request" : s.size}</span>
                <span className="font-semibold">{s.price}</span>
                <a
                  href={whatsappLink(`Hello, I'm interested in a ${s.name.toLowerCase()} (${s.floor.toLowerCase()}) at Kamsmic Shopping Mall.`)}
                  className="btn mt-3 inline-flex w-fit items-center gap-2 rounded-full border border-gold/70 px-4 py-2 text-sm font-semibold text-gold hover:bg-gold hover:text-cocoa md:mt-0"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Ask about this
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Facilities */}
      <section id="facilities" className="bg-concrete py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <p className="eyebrow">Facilities</p>
          <h2 className="mt-4 max-w-2xl text-4xl md:text-5xl">Built for business that runs late</h2>
          <div className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2">
            {facilities.map((f) => (
              <article key={f.title}>
                <div className="group relative aspect-[16/9] overflow-hidden rounded-lg bg-cocoa">
                  <Image
                    src={f.image.src}
                    alt={f.image.alt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </div>
                <h3 className="mt-5 text-2xl md:text-[1.75rem]">{f.title}</h3>
                <p className="mt-2 max-w-md text-cocoa/80">{f.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section aria-labelledby="gallery-heading" className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <p className="eyebrow">Gallery</p>
          <h2 id="gallery-heading" className="mt-4 text-4xl md:text-5xl">
            See the mall
          </h2>
        </div>
        <ul className="mx-auto mt-10 flex max-w-6xl snap-x gap-4 overflow-x-auto px-5 pb-4 md:grid md:grid-cols-3 md:overflow-visible">
          {gallery.map((g, i) => (
            <li
              key={g.src}
              className={`group relative aspect-[4/3] w-[80vw] shrink-0 snap-start overflow-hidden rounded-lg bg-concrete md:w-auto ${
                i === 0 ? "md:col-span-2 md:row-span-2 md:aspect-auto" : ""
              }`}
            >
              <Image
                src={g.src}
                alt={g.alt}
                fill
                sizes="(min-width: 768px) 33vw, 80vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
            </li>
          ))}
        </ul>
      </section>

      {/* How to get a shop */}
      <section aria-labelledby="steps-heading" className="border-t border-line py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <p className="eyebrow">Getting started</p>
          <h2 id="steps-heading" className="mt-4 text-4xl md:text-5xl">
            How to get a shop
          </h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-4 md:gap-8">
            {steps.map((s, i) => (
              <li key={s.title} className="border-t-2 border-cocoa pt-5">
                <span className="font-display text-6xl leading-none font-extrabold tracking-tight text-gold tabular-nums" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-xl md:text-2xl">{s.title}</h3>
                <p className="mt-2 text-cocoa/80">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Location */}
      <section id="location" className="bg-cocoa text-white">
        <div className="mx-auto grid max-w-6xl md:grid-cols-2">
          <div className="px-5 py-20 md:py-24 md:pr-12">
            <p className="eyebrow eyebrow-light">Location</p>
            <h2 className="mt-4 text-4xl md:text-5xl">Right on the Onitsha–Asaba Road</h2>
            <address className="mt-6 text-lg leading-relaxed not-italic text-white/85">
              {site.address.line1}
              <br />
              {site.address.line2}
              <br />
              {site.address.city}, {site.address.state}
            </address>
            <p className="mt-4 text-white/70">Inspections: {site.inspectionHours}</p>
            <a
              href={mapsSearch}
              target="_blank"
              rel="noopener"
              className="btn mt-8 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3.5 font-semibold text-cocoa hover:bg-gold-soft"
            >
              <PinIcon />
              Get directions
            </a>
          </div>
          <div className="relative min-h-80 md:min-h-full">
            <iframe
              title="Map showing Kamsmic Shopping Mall"
              src={mapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0 grayscale-[30%]"
            />
          </div>
        </div>
      </section>

      {/* Enquiry */}
      <section id="enquire" className="bg-brick py-20 text-white md:py-28">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[1fr_1.4fr] md:gap-16">
          <div>
            <p className="eyebrow eyebrow-light">Visit the mall</p>
            <h2 className="mt-4 text-4xl md:text-5xl">Book an inspection</h2>
            <p className="mt-5 text-lg leading-relaxed text-white/85">
              Leave your details and our team will call you back to arrange a visit. Prefer to chat?
            </p>
            <a
              href={whatsappLink("Hello, I'd like to book an inspection at Kamsmic Shopping Mall.")}
              className="mt-5 inline-flex items-center gap-2 font-semibold text-gold-soft underline underline-offset-4"
            >
              <WhatsAppIcon />
              Book on WhatsApp instead
            </a>
          </div>
          <EnquiryForm />
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-heading" className="py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-5">
          <p className="eyebrow">FAQ</p>
          <h2 id="faq-heading" className="mt-4 text-4xl md:text-5xl">
            Questions traders ask
          </h2>
          <div className="mt-10 divide-y divide-line border-y border-line">
            {faqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold tracking-tight hover:text-brick [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="text-2xl text-brick transition-transform group-open:rotate-45" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-[65ch] leading-relaxed text-cocoa/80">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
