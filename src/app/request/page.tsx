import type { Metadata } from "next";
import { Clock, Phone, ShieldCheck } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { allServices } from "@/data/services";
import { site, whatsappLink } from "@/lib/site";
import { RequestForm } from "./RequestForm";

export const metadata: Metadata = {
  title: "Request a Service",
  description: "Tell us what you need and Ti-Net will match you with a vetted engineer. It takes about a minute.",
};

export default async function RequestPage({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const { service } = await searchParams;
  const initial = allServices.some((s) => s.slug === service) ? service : "";

  return (
    <div className="bg-navy-50">
      <div className="container-page grid gap-10 py-12 sm:py-16 lg:grid-cols-[1fr_320px]">
        <div>
          <p className="eyebrow">Request a service</p>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Tell us about the job</h1>
          <p className="mt-2 mb-8 text-lg">It takes about a minute. No payment needed now.</p>
          <RequestForm initialService={initial} />
        </div>

        <aside className="space-y-4 lg:pt-24">
          <div className="card">
            <h2 className="font-semibold">What happens next?</h2>
            <ol className="mt-3 space-y-3 text-sm">
              <li className="flex gap-3"><span className="font-display font-bold text-sun-600">1</span>We call to confirm the details.</li>
              <li className="flex gap-3"><span className="font-display font-bold text-sun-600">2</span>A vetted engineer visits and gives you a clear quote.</li>
              <li className="flex gap-3"><span className="font-display font-bold text-sun-600">3</span>You approve, the work gets done, and you pay once you&apos;re satisfied.</li>
            </ol>
          </div>
          <div className="card space-y-3 text-sm">
            <p className="flex items-center gap-2"><ShieldCheck className="size-5 text-sun-600" aria-hidden /> Vetted Ti-Net engineers</p>
            <p className="flex items-center gap-2"><Clock className="size-5 text-sun-600" aria-hidden /> {site.hours}</p>
          </div>
          <div className="card">
            <h2 className="font-semibold">Prefer to talk?</h2>
            <div className="mt-3 space-y-2">
              {site.phones.map((p) => (
                <a key={p.tel} href={`tel:${p.tel}`} className="btn-navy w-full">
                  <Phone className="size-4" aria-hidden /> {p.display}
                </a>
              ))}
              <a href={whatsappLink("Hello Ti-Net, I need help with a job.")} target="_blank" rel="noopener" className="btn-whatsapp w-full">
                <WhatsAppIcon /> WhatsApp
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
