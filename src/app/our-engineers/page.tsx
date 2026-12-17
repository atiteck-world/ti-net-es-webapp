import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgeCheck, ClipboardCheck, FileSearch, IdCard, MessageSquareText, Wrench } from "lucide-react";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Our Engineers",
  description: "Every Ti-Net engineer is ID-checked, skills-tested and reference-checked. See our vetting process and standards.",
};

export default function OurEngineersPage() {
  return (
    <>
      <PageHero eyebrow="Our engineers" title="Only vetted professionals carry the Ti-Net name">
        Letting someone into your home or business takes trust. That&apos;s why every Ti-Net engineer goes through a
        strict selection process before taking a single job.
      </PageHero>

      <section className="py-16">
        <div className="container-page">
          <h2 className="text-3xl font-bold">Our vetting process</h2>
          <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {[
              { icon: IdCard, title: "Identity check", text: "Verified Ghana Card and contact details." },
              { icon: Wrench, title: "Skills assessment", text: "Hands-on test of their trade by a senior engineer." },
              { icon: FileSearch, title: "Reference checks", text: "We speak to previous clients and employers." },
              { icon: ClipboardCheck, title: "Standards training", text: "Safety, professionalism and Ti-Net quality standards." },
              { icon: MessageSquareText, title: "Ongoing reviews", text: "Customer feedback after every job keeps standards high." },
            ].map((s, i) => (
              <li key={s.title} className="card">
                <span className="text-xs font-bold text-sun-600">STEP {i + 1}</span>
                <s.icon className="mt-2 size-7 text-navy-800" aria-hidden />
                <h3 className="mt-3 font-semibold">{s.title}</h3>
                <p className="mt-1 text-sm">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-navy-50 py-16">
        <div className="container-page grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold">The Ti-Net standard</h2>
            <p className="mt-3">On every job, you can expect your engineer to:</p>
          </div>
          <ul className="space-y-3">
            {[
              "Arrive on time, in Ti-Net uniform, with ID",
              "Explain the problem and the quote clearly before starting",
              "Use the right tools and quality materials",
              "Follow safety practices and protect your property",
              "Clean up after the job",
              "Stand behind their work",
            ].map((t) => (
              <li key={t} className="flex gap-3 rounded-xl bg-white p-4 shadow-sm">
                <BadgeCheck className="size-5 shrink-0 text-sun-600" aria-hidden /> {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16">
        <div className="container-page rounded-3xl bg-navy-900 p-8 text-white sm:p-12">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">We&apos;re building our founding team</h2>
          <p className="mt-3 max-w-2xl text-navy-100">
            Are you an electrician, plumber, AC technician, mason, carpenter, painter, welder or other skilled tradesperson?
            Join Ti-Net and grow with us.
          </p>
          <Link href="/join" className="btn-primary mt-6">
            Apply to join <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
