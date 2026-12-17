import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, Mail, Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Call ${site.phones.map((p) => p.display).join(" or ")}, WhatsApp or email Ti-Net Engineering Services.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="We're here to help">
        Call, WhatsApp or email us. For a new job, the fastest way is the request form.
      </PageHero>
      <section className="py-16">
        <div className="container-page grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          <div className="card">
            <Phone className="size-7 text-sun-600" aria-hidden />
            <h2 className="mt-3 font-semibold">Call us</h2>
            {site.phones.map((p) => (
              <a key={p.tel} href={`tel:${p.tel}`} className="mt-1 block text-lg font-semibold text-navy-900 hover:text-sun-600">
                {p.display}
              </a>
            ))}
          </div>
          <div className="card">
            <WhatsAppIcon className="size-7 text-[#25D366]" />
            <h2 className="mt-3 font-semibold">WhatsApp</h2>
            <p className="mt-1 text-sm">Send a message and photos of the job.</p>
            <a href={whatsappLink("Hello Ti-Net, ")} target="_blank" rel="noopener" className="btn-whatsapp mt-3">
              Start chat
            </a>
          </div>
          <div className="card">
            <Mail className="size-7 text-sun-600" aria-hidden />
            <h2 className="mt-3 font-semibold">Email</h2>
            <a href={`mailto:${site.email}`} className="mt-1 block break-all font-semibold text-navy-900 hover:text-sun-600">
              {site.email}
            </a>
          </div>
          <div className="card">
            <Clock className="size-7 text-sun-600" aria-hidden />
            <h2 className="mt-3 font-semibold">Working hours</h2>
            <p className="mt-1">{site.hours}</p>
            <p className="mt-1 text-sm text-slate-500">Emergency requests are attended to as soon as possible.</p>
          </div>
        </div>
        <div className="container-page mt-10">
          <div className="flex flex-col items-start justify-between gap-4 rounded-3xl bg-navy-900 p-8 text-white sm:flex-row sm:items-center">
            <div>
              <h2 className="text-2xl font-bold text-white">Have a job for us?</h2>
              <p className="mt-1 text-navy-100">The request form gets your job to the right engineer fastest.</p>
            </div>
            <Link href="/request" className="btn-primary">
              Request a Service <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
