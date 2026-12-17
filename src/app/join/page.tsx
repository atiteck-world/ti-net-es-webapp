import type { Metadata } from "next";
import { BadgeCheck, Briefcase, GraduationCap, HandCoins, Shirt, TrendingUp } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { cedis, site } from "@/lib/site";
import { JoinForm } from "./JoinForm";

export const metadata: Metadata = {
  title: "Join as an Artisan",
  description: "Skilled electricians, plumbers, masons, carpenters, technicians and more: join Ti-Net as a founding engineer.",
};

const exampleJob = 1000;

export default function JoinPage() {
  const fee = (exampleJob * site.serviceFeePercent) / 100;

  return (
    <>
      <PageHero eyebrow="Join Ti-Net" title="Your skill. Our network. More work.">
        Ti-Net is building Ghana&apos;s most trusted network of craftsmen and engineers. We&apos;re now recruiting our
        founding team.
      </PageHero>

      <section className="py-16">
        <div className="container-page">
          <h2 className="text-3xl font-bold">Why join Ti-Net?</h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: Briefcase, title: "Steady jobs", text: "We find the customers; you focus on doing great work." },
              { icon: HandCoins, title: `Keep ${100 - site.serviceFeePercent}% of workmanship`, text: `Ti-Net's fee is a fixed ${site.serviceFeePercent}% of workmanship only. Nothing is taken from materials.` },
              { icon: BadgeCheck, title: "A trusted brand", text: "The Ti-Net Verified badge tells customers they can trust you." },
              { icon: GraduationCap, title: "Training", text: "Skills upgrades in new technologies like solar, smart home and modern finishes." },
              { icon: Shirt, title: "Uniform & ID", text: "Branded uniform and ID card for a professional look on every job." },
              { icon: TrendingUp, title: "Grow with us", text: "Founding engineers grow into team lead and supervisor roles as we expand." },
            ].map((b) => (
              <li key={b.title} className="card">
                <b.icon className="size-7 text-sun-600" aria-hidden />
                <h3 className="mt-3 font-semibold">{b.title}</h3>
                <p className="mt-1 text-sm">{b.text}</p>
              </li>
            ))}
          </ul>

          <div className="mt-10 rounded-3xl bg-navy-900 p-8 text-white">
            <p className="eyebrow text-sun-500">Simple, fair earnings</p>
            <p className="mt-3 text-lg text-navy-100">On a job with {cedis(exampleJob)} workmanship:</p>
            <dl className="mt-4 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl bg-white/10 p-5">
                <dt className="text-sm text-navy-100">Workmanship</dt>
                <dd className="mt-1 font-display text-3xl font-bold text-white">{cedis(exampleJob)}</dd>
              </div>
              <div className="rounded-2xl bg-white/10 p-5">
                <dt className="text-sm text-navy-100">Ti-Net fee ({site.serviceFeePercent}%)</dt>
                <dd className="mt-1 font-display text-3xl font-bold text-white">{cedis(fee)}</dd>
              </div>
              <div className="rounded-2xl bg-sun-500 p-5 text-navy-950">
                <dt className="text-sm font-medium">You keep</dt>
                <dd className="mt-1 font-display text-3xl font-bold">{cedis(exampleJob - fee)}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="bg-navy-50 py-16">
        <div className="container-page grid gap-10 lg:grid-cols-[320px_1fr]">
          <div>
            <h2 className="text-3xl font-bold">Apply now</h2>
            <p className="mt-3">How we select engineers:</p>
            <ol className="mt-4 space-y-3 text-sm">
              {["Submit this application", "Phone interview", "Skills assessment at a job or workshop", "ID & reference checks", "Onboarding and Ti-Net standards training"].map((s, i) => (
                <li key={s} className="flex gap-3">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-navy-900 text-xs font-bold text-sun-500">{i + 1}</span>
                  {s}
                </li>
              ))}
            </ol>
          </div>
          <JoinForm />
        </div>
      </section>
    </>
  );
}
