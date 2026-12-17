import type { Metadata } from "next";
import { BadgeCheck, ClipboardList, FileText, MessageCircle, Star, Users } from "lucide-react";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { cedis, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "How It Works & Pricing",
  description: "How Ti-Net connects you to vetted engineers, and how our transparent pricing works.",
};

const steps = [
  { icon: MessageCircle, title: "Request", text: "Tell us what you need through the website, a phone call or WhatsApp. Photos help." },
  { icon: Users, title: "Match", text: "We assign a vetted Ti-Net engineer with the right skills, close to your location." },
  { icon: FileText, title: "Quote", text: "The engineer assesses the job and gives a clear, itemised quote. Nothing starts until you approve it." },
  { icon: ClipboardList, title: "Work", text: "The job is done to Ti-Net standards: on time, safely, and cleaned up afterwards." },
  { icon: BadgeCheck, title: "Inspect & pay", text: "You check the work. Pay once you're satisfied." },
  { icon: Star, title: "Rate", text: "Tell us how it went. Your feedback keeps our standards high." },
];

export default function HowItWorksPage() {
  const workmanship = 800;
  const materials = 450;
  const fee = (workmanship * site.serviceFeePercent) / 100;

  return (
    <>
      <PageHero eyebrow="How it works" title="Simple for you. Accountable for us.">
        Ti-Net handles finding, vetting and coordinating skilled engineers, so getting work done is easy and stress-free.
      </PageHero>

      <section className="py-16">
        <div className="container-page">
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="card">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-full bg-navy-900 font-display font-bold text-sun-500">{i + 1}</span>
                  <s.icon className="size-6 text-sun-600" aria-hidden />
                </div>
                <h2 className="mt-4 text-lg font-semibold">{s.title}</h2>
                <p className="mt-1 text-sm leading-relaxed">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="pricing" className="scroll-mt-28 bg-navy-50 py-16">
        <div className="container-page grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow">Pricing</p>
            <h2 className="mt-2 text-3xl font-bold">Transparent pricing. No surprises.</h2>
            <ul className="mt-6 space-y-4">
              <li>
                <strong className="text-navy-900">Workmanship</strong>: the engineer&apos;s charge for labour and skill,
                quoted and agreed before work starts.
              </li>
              <li>
                <strong className="text-navy-900">Materials</strong>: listed item by item and charged at cost. We never
                mark up materials. You can also supply your own.
              </li>
              <li>
                <strong className="text-navy-900">Ti-Net&apos;s fee</strong>: a fixed {site.serviceFeePercent}% of
                workmanship, already included in the quote. It pays for vetting, coordination and quality follow-up.
              </li>
            </ul>
          </div>

          <div className="card p-8">
            <p className="text-sm font-semibold text-slate-500">Example quote: AC installation</p>
            <dl className="mt-4 divide-y divide-slate-100">
              <div className="flex justify-between py-3">
                <dt>Workmanship</dt>
                <dd className="font-semibold text-navy-900">{cedis(workmanship)}</dd>
              </div>
              <div className="flex justify-between py-3 pl-4 text-sm text-slate-500">
                <dt>of which goes to your engineer</dt>
                <dd>{cedis(workmanship - fee)}</dd>
              </div>
              <div className="flex justify-between py-3 pl-4 text-sm text-slate-500">
                <dt>of which is Ti-Net&apos;s fee ({site.serviceFeePercent}%)</dt>
                <dd>{cedis(fee)}</dd>
              </div>
              <div className="flex justify-between py-3">
                <dt>Materials (at cost, itemised)</dt>
                <dd className="font-semibold text-navy-900">{cedis(materials)}</dd>
              </div>
              <div className="flex justify-between py-3 text-lg">
                <dt className="font-bold text-navy-900">Total you pay</dt>
                <dd className="font-bold text-navy-900">{cedis(workmanship + materials)}</dd>
              </div>
            </dl>
            <p className="mt-3 text-xs text-slate-500">Figures are for illustration only. Every job is quoted individually.</p>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
