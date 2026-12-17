import type { Metadata } from "next";
import { ChevronDown } from "lucide-react";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { faqs } from "@/data/faq";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Answers about booking, pricing, payment, vetting and joining Ti-Net Engineering Services.",
};

export default function FaqPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <PageHero eyebrow="FAQ" title="Frequently asked questions" />
      <section className="py-16">
        <div className="container-page max-w-3xl space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="group card p-0">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-semibold text-navy-900">
                {f.q}
                <ChevronDown className="size-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden />
              </summary>
              <p className="px-5 pb-5 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
      <CtaBand title="Still have a question?" text="Call or WhatsApp us. We're happy to help." />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
