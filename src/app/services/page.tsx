import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CtaBand } from "@/components/CtaBand";
import { CategoryIcon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { allServices, categories } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Electrical, security systems, AC and heating, plumbing, masonry, carpentry, interiors, metal and glass, appliances and maintenance plans. All from Ti-Net Engineering Services.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Our services" title={`${allServices.length} services across ${categories.length} trades`}>
        Whatever the job, from a faulty socket to a full building fit-out, Ti-Net has a vetted engineer for it.
      </PageHero>

      <nav aria-label="Service categories" className="sticky top-16 z-30 border-b border-slate-200 bg-white/95 backdrop-blur sm:top-24">
        <div className="container-page flex gap-2 overflow-x-auto py-3">
          {categories.map((c) => (
            <a
              key={c.slug}
              href={`#${c.slug}`}
              className="shrink-0 rounded-full border border-slate-200 px-3 py-1.5 text-sm font-medium text-navy-900 hover:border-sun-500 hover:bg-sun-50"
            >
              {c.name}
            </a>
          ))}
        </div>
      </nav>

      <div className="container-page space-y-16 py-16">
        {categories.map((c) => (
          <section key={c.slug} id={c.slug} className="scroll-mt-40">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex items-start gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-navy-900 text-sun-500">
                  <CategoryIcon name={c.icon} className="size-6" />
                </span>
                <div>
                  <h2 className="text-2xl font-bold">{c.name}</h2>
                  <p className="mt-1 max-w-2xl">{c.description}</p>
                </div>
              </div>
              <Link href={`/services/${c.slug}`} className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-sun-600 hover:text-navy-900">
                View category <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {c.services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${c.slug}/${s.slug}`}
                    className="card block h-full transition hover:-translate-y-0.5 hover:border-sun-500 hover:shadow-md"
                  >
                    <h3 className="font-semibold">{s.name}</h3>
                    <p className="mt-1 text-sm text-slate-500">{s.summary}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <CtaBand title="Can't find what you need?" text="Tell us about the job anyway. Our network covers many more trades." />
    </>
  );
}
