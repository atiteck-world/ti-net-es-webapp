import Link from "next/link";
import { Clock, Mail, Phone } from "lucide-react";
import { categories } from "@/data/services";
import { site, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Footer() {
  return (
    <footer className="bg-navy-950 text-navy-100">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-2xl font-bold text-white">
            Ti-Net <span className="text-sun-500">Engineering</span>
          </p>
          <p className="mt-3 text-sm leading-relaxed text-navy-100/80">
            Skilled craftsmen for the 21st century. We connect you to vetted engineers and artisans for every job in your
            home or business.
          </p>
          <p className="mt-4 text-sm font-semibold text-sun-500">“{site.motto}”</p>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white">Services</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/services/${c.slug}`} className="hover:text-sun-500">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white">Company</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {[
              ["/about", "About Us"],
              ["/how-it-works", "How It Works & Pricing"],
              ["/our-engineers", "Our Engineers"],
              ["/for-business", "For Business"],
              ["/shop", "Electrical Materials"],
              ["/join", "Join as an Artisan"],
              ["/faq", "FAQ"],
              ["/contact", "Contact"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="hover:text-sun-500">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white">Get in touch</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {site.phones.map((p) => (
              <li key={p.tel}>
                <a href={`tel:${p.tel}`} className="flex items-center gap-2 hover:text-sun-500">
                  <Phone className="size-4" aria-hidden /> {p.display}
                </a>
              </li>
            ))}
            <li>
              <a href={whatsappLink()} className="flex items-center gap-2 hover:text-sun-500" target="_blank" rel="noopener">
                <WhatsAppIcon className="size-4" /> Chat on WhatsApp
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex items-center gap-2 break-all hover:text-sun-500">
                <Mail className="size-4 shrink-0" aria-hidden /> {site.email}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Clock className="size-4" aria-hidden /> {site.hours}
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-navy-100/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/terms" className="hover:text-sun-500">Terms of Service</Link>
            <Link href="/privacy" className="hover:text-sun-500">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
