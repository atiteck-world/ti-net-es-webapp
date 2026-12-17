import type { Metadata } from "next";
import Link from "next/link";
import { Building, Building2, Factory, HardHat, Hotel, Store } from "lucide-react";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { getCategory } from "@/data/services";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "For Business",
  description: "Maintenance contracts, AC servicing plans and multi-trade projects for landlords, estates, offices, shops and factories.",
};

export default function ForBusinessPage() {
  const plans = getCategory("service-plans")!;
  return (
    <>
      <PageHero eyebrow="For business" title="One partner for every building need">
        Landlords, estate managers, offices, shops, hotels, factories and contractors: let Ti-Net handle your maintenance
        and projects with one point of contact.
      </PageHero>

      <section className="py-16">
        <div className="container-page">
          <h2 className="text-3xl font-bold">Who we work with</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: Building, title: "Landlords & property managers", text: "Fast, reliable repairs for your tenants, with reports for you." },
              { icon: Building2, title: "Estates & apartments", text: "Planned maintenance for shared systems: pumps, fences, gates, lighting." },
              { icon: Store, title: "Shops & offices", text: "AC fleets, lighting, CCTV, networking and fit-outs." },
              { icon: Hotel, title: "Hotels & hospitality", text: "Rapid response to keep rooms and guests comfortable." },
              { icon: Factory, title: "Factories & workshops", text: "Machine installation, three-phase power and electrical maintenance." },
              { icon: HardHat, title: "Contractors & developers", text: "Reliable subcontracted trades for your building projects." },
            ].map((s) => (
              <li key={s.title} className="card">
                <s.icon className="size-7 text-sun-600" aria-hidden />
                <h3 className="mt-3 font-semibold">{s.title}</h3>
                <p className="mt-1 text-sm">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-navy-50 py-16">
        <div className="container-page">
          <h2 className="text-3xl font-bold">Plans & contracts</h2>
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {plans.services.map((s) => (
              <div key={s.slug} className="card flex flex-col">
                <h3 className="text-lg font-semibold">{s.name}</h3>
                <p className="mt-2 text-sm">{s.summary}</p>
                <ul className="mt-4 list-disc space-y-1 pl-5 text-sm">
                  {s.includes.map((i) => <li key={i}>{i}</li>)}
                </ul>
                <Link href={`/request?service=${s.slug}`} className="btn-primary mt-6 self-start sm:mt-auto">
                  Request a proposal
                </Link>
              </div>
            ))}
          </div>
          <p className="mt-8">
            Have a bigger project?{" "}
            <a href={whatsappLink("Hello Ti-Net, I'd like to discuss a business/maintenance contract.")} target="_blank" rel="noopener" className="font-semibold text-sun-600 hover:text-navy-900">
              Talk to us on WhatsApp
            </a>{" "}
            or <Link href="/contact" className="font-semibold text-sun-600 hover:text-navy-900">get in touch</Link>.
          </p>
        </div>
      </section>

      <CtaBand title="Let's keep your property running" text="Request a site visit and a tailored maintenance proposal." />
    </>
  );
}
