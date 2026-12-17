import type { Metadata } from "next";
import { Eye, Lightbulb, Target } from "lucide-react";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: "Ti-Net Engineering Services is a forward-looking company providing the craftsmen and artisans needed for the 21st century.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About Ti-Net" title="Craftsmanship for the 21st century">
        {site.name} is a forward-looking company focused on providing the skilled craftsmen and artisans that modern homes
        and businesses need.
      </PageHero>

      <section className="py-16">
        <div className="container-page grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div className="space-y-4 text-lg leading-relaxed">
            <h2 className="text-3xl font-bold">Why we started</h2>
            <p>
              Finding a reliable electrician, plumber, mason or carpenter is often a matter of luck. You ask around, hope
              for the best, and too often deal with missed appointments, unclear prices and work that doesn&apos;t last.
            </p>
            <p>
              Meanwhile, buildings are changing. Solar power, smart security, modern finishes and efficient cooling demand
              artisans who combine traditional skill with up-to-date knowledge.
            </p>
            <p>
              Ti-Net exists to close that gap. We find, vet and train skilled engineers across every trade, and{" "}
              <strong className="text-navy-900">connect customers directly to them</strong>, with clear pricing and
              accountability on every job.
            </p>
          </div>
          <ul className="space-y-4">
            {[
              { icon: Target, title: "Our mission", text: "To connect every home and business to skilled, trustworthy craftsmen, quickly and transparently." },
              { icon: Eye, title: "Our vision", text: "To be the most trusted name in building services and artisan skills in Ghana and beyond." },
              { icon: Lightbulb, title: "Our motto", text: `“${site.motto}.”` },
            ].map((v) => (
              <li key={v.title} className="card">
                <v.icon className="size-7 text-sun-600" aria-hidden />
                <h3 className="mt-3 font-semibold">{v.title}</h3>
                <p className="mt-1">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-navy-50 py-16">
        <div className="container-page">
          <h2 className="text-3xl font-bold">What we value</h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Quality", "Work done right the first time, to lasting standards."],
              ["Honesty", "Clear quotes, materials at cost, no hidden charges."],
              ["Reliability", "We show up when we say we will."],
              ["Growth", "We invest in our engineers' skills and careers."],
            ].map(([t, d]) => (
              <li key={t} className="card">
                <h3 className="text-lg font-semibold">{t}</h3>
                <p className="mt-1 text-sm">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
