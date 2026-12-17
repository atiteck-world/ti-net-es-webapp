import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  ChevronRight,
  HandCoins,
  HardHat,
  MessageCircle,
  ShoppingCart,
  Sparkles,
  Users,
  Wrench,
} from "lucide-react";
import { CtaBand } from "@/components/CtaBand";
import { CategoryIcon } from "@/components/Icon";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { allServices, categories } from "@/data/services";
import { site, whatsappLink } from "@/lib/site";

const popular = [
  "ac-repair-maintenance",
  "house-wiring",
  "cctv-installation",
  "pipe-installation-repair",
  "painting-decorating",
  "solar-systems",
];

export default function Home() {
  const popularServices = popular
    .map((slug) => allServices.find((s) => s.slug === slug))
    .filter((s) => s !== undefined);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-900 text-white">
        <div className="rays pointer-events-none absolute inset-0" aria-hidden />
        <div className="container-page relative grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-sun-400">
              <Sparkles className="size-3.5" aria-hidden /> Now serving homes & businesses in Ghana
            </p>
            <h1 className="mt-5 text-4xl leading-tight font-extrabold text-white sm:text-6xl">
              Skilled craftsmen for the <span className="text-sun-500">21st century</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-navy-100">
              One call connects you to vetted Ti-Net engineers and artisans for electrical, AC, plumbing, masonry,
              carpentry, interiors, security systems and more.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/request" className="btn-primary px-7 py-3.5 text-base">
                Request a Service <ArrowRight className="size-4" aria-hidden />
              </Link>
              <a
                href={whatsappLink("Hello Ti-Net, I need help with a job.")}
                target="_blank"
                rel="noopener"
                className="btn-whatsapp px-7 py-3.5 text-base"
              >
                <WhatsAppIcon /> Chat on WhatsApp
              </a>
            </div>
            <p className="mt-6 text-sm text-navy-100/80">
              Or call{" "}
              {site.phones.map((p, i) => (
                <span key={p.tel}>
                  {i > 0 && " / "}
                  <a href={`tel:${p.tel}`} className="font-semibold text-white underline-offset-4 hover:underline">
                    {p.display}
                  </a>
                </span>
              ))}
            </p>
          </div>

          <div className="rounded-3xl bg-white p-6 text-slate-700 shadow-2xl shadow-black/30">
            <h2 className="text-lg font-bold">What do you need help with?</h2>
            <p className="mt-1 text-sm text-slate-500">Popular requests. Tap one to get started.</p>
            <ul className="mt-4 divide-y divide-slate-100">
              {popularServices.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/request?service=${s.slug}`}
                    className="group flex items-center gap-3 py-3 text-sm font-medium text-navy-900"
                  >
                    <span className="flex size-9 items-center justify-center rounded-xl bg-navy-50 text-navy-800 group-hover:bg-sun-500 group-hover:text-navy-950">
                      <CategoryIcon name={s.category.icon} className="size-4.5" />
                    </span>
                    <span className="flex-1">{s.name}</span>
                    <ChevronRight className="size-4 text-slate-400 group-hover:text-navy-900" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/services" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-sun-600 hover:text-navy-900">
              See all {allServices.length} services <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="eyebrow">Our services</p>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Every trade your property needs, under one roof</h2>
            <p className="mt-3 text-lg">
              Stop searching for a different artisan for every job. Ti-Net brings the trades together.
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((c) => (
              <Link
                key={c.slug}
                href={`/services/${c.slug}`}
                className="group card flex gap-4 transition hover:-translate-y-0.5 hover:border-sun-500 hover:shadow-md"
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-navy-900 text-sun-500 group-hover:bg-sun-500 group-hover:text-navy-950">
                  <CategoryIcon name={c.icon} className="size-6" />
                </span>
                <div>
                  <h3 className="font-semibold">{c.name}</h3>
                  <p className="mt-1 text-sm text-slate-500">{c.short}</p>
                </div>
              </Link>
            ))}
            <Link
              href="/shop"
              className="group card flex gap-4 border-dashed transition hover:-translate-y-0.5 hover:border-sun-500 hover:shadow-md"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-sun-50 text-sun-600 group-hover:bg-sun-500 group-hover:text-navy-950">
                <ShoppingCart className="size-6" aria-hidden />
              </span>
              <div>
                <h3 className="font-semibold">Electrical Materials</h3>
                <p className="mt-1 text-sm text-slate-500">Cables, breakers, sockets, lighting, AC units and CCTV kits.</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-navy-50 py-20">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="eyebrow">How it works</p>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">From request to job done in three steps</h2>
          </div>
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: MessageCircle,
                title: "Tell us what you need",
                text: "Fill a 1-minute request form, call us or send a WhatsApp message with photos of the job.",
              },
              {
                icon: Users,
                title: "We match a vetted engineer",
                text: "We assign the right Ti-Net engineer for your job and location. You get a clear quote before any work starts.",
              },
              {
                icon: BadgeCheck,
                title: "Job done, your way",
                text: "The work is completed to Ti-Net standards. You inspect it, then pay. Tell us how we did.",
              },
            ].map((step, i) => (
              <li key={step.title} className="card relative">
                <span className="absolute top-6 right-6 font-display text-5xl font-extrabold text-navy-100">{i + 1}</span>
                <step.icon className="size-8 text-sun-600" aria-hidden />
                <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed">{step.text}</p>
              </li>
            ))}
          </ol>
          <Link href="/how-it-works" className="mt-8 inline-flex items-center gap-1 font-semibold text-navy-900 hover:text-sun-600">
            Learn more about how we work <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </section>

      {/* Why Ti-Net */}
      <section className="py-20">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow">Why Ti-Net</p>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Craftsmanship meets modern engineering</h2>
            <p className="mt-4 text-lg">
              Ti-Net is a new kind of artisan company. We take the skill and pride of traditional craftsmanship and back it
              with the standards, accountability and convenience customers expect today.
            </p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: HardHat, title: "Vetted engineers", text: "Every engineer is ID-checked, skills-tested and reference-checked before joining." },
              { icon: Wrench, title: "One call, every trade", text: "Electrical to carpentry, one trusted point of contact for the whole job." },
              {
                icon: HandCoins,
                title: "Transparent pricing",
                text: "Quotes agreed before work starts. Materials at cost, never marked up.",
              },
              { icon: ShoppingCart, title: "Materials supplied", text: "We also deal in quality electrical materials, so jobs don't stall waiting on parts." },
            ].map((f) => (
              <li key={f.title} className="card">
                <f.icon className="size-7 text-navy-800" aria-hidden />
                <h3 className="mt-3 font-semibold">{f.title}</h3>
                <p className="mt-1 text-sm leading-relaxed">{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Business + Artisans */}
      <section className="pb-20">
        <div className="container-page grid gap-6 lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-3xl bg-navy-900 p-8 text-white sm:p-10">
            <div className="rays pointer-events-none absolute inset-0 opacity-70" aria-hidden />
            <div className="relative">
              <Building2 className="size-9 text-sun-500" aria-hidden />
              <h2 className="mt-4 text-2xl font-bold text-white">For landlords, estates & businesses</h2>
              <p className="mt-3 text-navy-100">
                Maintenance contracts, AC servicing plans and multi-trade projects, all with a single point of contact.
              </p>
              <Link href="/for-business" className="btn-primary mt-6">
                Explore business services <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </div>
          <div className="rounded-3xl bg-sun-50 p-8 sm:p-10">
            <HardHat className="size-9 text-sun-600" aria-hidden />
            <h2 className="mt-4 text-2xl font-bold">Are you a skilled artisan or engineer?</h2>
            <p className="mt-3">
              Join Ti-Net as a founding engineer. Get steady jobs, training and a trusted brand behind you, and keep{" "}
              {100 - site.serviceFeePercent}% of your workmanship.
            </p>
            <Link href="/join" className="btn-navy mt-6">
              Apply to join <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
