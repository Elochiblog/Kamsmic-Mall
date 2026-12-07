"use client";

import Link from "next/link";
import { useState } from "react";
import { nav, site, whatsappLink } from "@/content/site";
import { CloseIcon, MenuIcon, WhatsAppIcon } from "./Icons";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-cocoa text-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Link href="/" className="font-display text-xl font-extrabold tracking-tight md:text-2xl" onClick={() => setOpen(false)}>
          Kamsmic <span className="font-semibold text-gold">Mall</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-medium text-white/85 hover:text-white">
              {item.label}
            </Link>
          ))}
          <a
            href={whatsappLink()}
            className="btn inline-flex items-center gap-2 rounded-full bg-gold px-4 py-2 text-sm font-semibold text-cocoa hover:bg-gold-soft"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Chat with leasing
          </a>
        </nav>

        <button
          type="button"
          className="md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Main" className="border-t border-white/10 px-5 pb-5 md:hidden">
          <ul className="flex flex-col">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block py-3 text-lg font-medium"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <a href={`tel:${site.phoneDisplay.replace(/\s/g, "")}`} className="mt-2 block text-white/75">
            Call {site.phoneDisplay}
          </a>
        </nav>
      )}
    </header>
  );
}
