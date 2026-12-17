import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, CircleAlert } from "lucide-react";
import { CtaBand } from "@/components/CtaBand";
import { CategoryIcon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { categories, getCategory } from "@/data/services";
import { site, whatsappLink } from "@/lib/site";

export const dynamicParams = false;

type Params = Promise<{ category: string; service: string }>;

export function generateStaticParams() {
  return categories.flatMap((c) => c.services.map((s) => ({ category: c.slug, service: s.slug })));
}

async function load(params: Params) {
  const { category: cs, service: ss } = await params;
  const category = getCategory(cs);
  const service = category?.services.find((s) => s.slug === ss);
  return category && service ? { category, service } : null;
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const data = await load(params);
  if (!data) return {};
  return {
    title: `${data.service.name} in ${site.country}`,
    description: `${data.service.summary} Book a vetted Ti-Net engineer today.`,
  };
}

export default async function ServicePage({ params }: { params: Params }) {
  const data = await load(params);
  if (!data) notFound();
  const { category, service } = data;
  const related = category.services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <PageHero eyebrow={category.name} title={service.name}>
        {service.summary}
      </PageHero>

      <div className="container-page grid gap-12 py-16 lg:grid-cols-[1fr_380px]">
        <div>
          <nav className="mb-8 text-sm text-slate-500" aria-label="Breadcrumb">
            <Link href="/services" className="hover:text-navy-900">Services</Link> /{" "}
            <Link href={`/services/${category.slug}`} className="hover:text-navy-900">{category.name}</Link> /{" "}
            <span className="text-navy-900">{service.name}</span>
          </nav>

          <h2 className="text-2xl font-bold">What&apos;s included</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {service.includes.map((item) => (
              <li key={item} className="flex gap-3 rounded-xl bg-navy-50 p-4">
                <Check className="mt-0.5 size-5 shrink-0 text-sun-600" aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <h2 className="mt-12 text-2xl font-bold">Common problems we solve</h2>
          <ul className="mt-4 space-y-2">
            {service.problems.map((p) => (
              <li key={p} className="flex gap-3">
                <CircleAlert className="mt-0.5 size-5 shrink-0 text-navy-700" aria-hidden /> {p}
              </li>
            ))}
          </ul>

          <h2 className="mt-12 text-2xl font-bold">How pricing works</h2>
          <p className="mt-3 leading-relaxed">
            Every job is different, so your engineer assesses the work and gives you a clear quote, with{" "}
            <strong>workmanship</strong> and <strong>materials</strong> listed separately, before anything starts.
            Materials are charged at cost, never marked up. Ti-Net&apos;s fee is a fixed {site.serviceFeePercent}% of
            workmanship, already included in your quote.{" "}
            <Link href="/how-it-works#pricing" className="font-semibold text-sun-600 hover:text-navy-900">
              More on pricing
            </Link>
          </p>

          {related.length > 0 && (
            <>
              <h2 className="mt-12 text-2xl font-bold">Related services</h2>
              <ul className="mt-4 grid gap-4 sm:grid-cols-3">
                {related.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${category.slug}/${s.slug}`} className="card block h-full text-sm hover:border-sun-500">
                      <span className="font-semibold text-navy-900">{s.name}</span>
                      <ArrowRight className="mt-2 size-4 text-sun-600" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        <aside className="lg:sticky lg:top-32 lg:self-start">
          <div className="card border-2 border-sun-500">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-navy-900 text-sun-500">
              <CategoryIcon name={category.icon} className="size-6" />
            </span>
            <h2 className="mt-4 text-xl font-bold">Book this service</h2>
            <p className="mt-2 text-sm">Free quote. A vetted engineer, matched to your location.</p>
            <Link href={`/request?service=${service.slug}`} className="btn-primary mt-5 w-full">
              Request this service
            </Link>
            <a
              href={whatsappLink(`Hello Ti-Net, I need help with: ${service.name}.`)}
              target="_blank"
              rel="noopener"
              className="btn-whatsapp mt-3 w-full"
            >
              <WhatsAppIcon /> Ask on WhatsApp
            </a>
            <p className="mt-4 text-center text-sm text-slate-500">
              Or call <a href={`tel:${site.phones[0].tel}`} className="font-semibold text-navy-900">{site.phones[0].display}</a>
            </p>
          </div>
        </aside>
      </div>

      <CtaBand />
    </>
  );
}
