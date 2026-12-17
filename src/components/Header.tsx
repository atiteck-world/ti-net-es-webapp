"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { site } from "@/lib/site";

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/for-business", label: "For Business" },
  { href: "/shop", label: "Materials" },
  { href: "/our-engineers", label: "Our Engineers" },
  { href: "/join", label: "Join as an Artisan" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="hidden bg-navy-900 text-xs text-navy-100 sm:block">
        <div className="container-page flex h-8 items-center justify-between">
          <span>{site.motto}</span>
          <div className="flex items-center gap-4">
            {site.phones.map((p) => (
              <a key={p.tel} href={`tel:${p.tel}`} className="flex items-center gap-1 hover:text-sun-500">
                <Phone className="size-3" aria-hidden /> {p.display}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex shrink-0 items-center" aria-label={`${site.name}, home`}>
          <Image src="/logo.png" alt={site.name} width={120} height={75} priority className="h-12 w-auto" />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {nav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-3 py-2 text-sm font-medium transition-colors ${
                  active ? "bg-navy-50 text-navy-900" : "text-slate-600 hover:text-navy-900"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/request" className="btn-primary hidden sm:inline-flex">
            Request a Service
          </Link>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full text-navy-900 hover:bg-navy-50 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" className="border-t border-slate-200 bg-white lg:hidden" aria-label="Mobile">
          <div className="container-page flex flex-col py-3">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="rounded-lg px-3 py-3 font-medium text-navy-900 hover:bg-navy-50">
                {item.label}
              </Link>
            ))}
            <Link href="/about" className="rounded-lg px-3 py-3 font-medium text-navy-900 hover:bg-navy-50">
              About Us
            </Link>
            <Link href="/request" className="btn-primary mt-3">
              Request a Service
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
