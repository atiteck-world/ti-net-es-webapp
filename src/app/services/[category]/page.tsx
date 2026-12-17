import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { categories, getCategory } from "@/data/services";

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const c = getCategory((await params).category);
  return c ? { title: `${c.name} Services`, description: c.description } : {};
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const category = getCategory((await params).category);
  if (!category) notFound();

  return (
    <>
      <PageHero eyebrow="Services" title={category.name}>
        {category.description}
      </PageHero>
      <div className="container-page py-16">
        <nav className="mb-8 text-sm text-slate-500" aria-label="Breadcrumb">
          <Link href="/services" className="hover:text-navy-900">Services</Link> / <span className="text-navy-900">{category.name}</span>
        </nav>
        <ul className="grid gap-6 md:grid-cols-2">
          {category.services.map((s) => (
            <li key={s.slug} className="card flex flex-col">
              <h2 className="text-xl font-semibold">{s.name}</h2>
              <p className="mt-2">{s.summary}</p>
              <ul className="mt-4 space-y-1.5 text-sm">
                {s.includes.map((item) => (
                  <li key={item} className="flex gap-2">
                    <Check className="mt-0.5 size-4 shrink-0 text-sun-600" aria-hidden /> {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3 pt-2 sm:mt-auto">
                <Link href={`/request?service=${s.slug}`} className="btn-primary">
                  Request this service
                </Link>
                <Link href={`/services/${category.slug}/${s.slug}`} className="btn text-navy-900 hover:bg-navy-50">
                  Details <ArrowRight className="size-4" aria-hidden />
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <CtaBand />
    </>
  );
}
