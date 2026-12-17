import Link from "next/link";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function CtaBand({
  title = "Ready to get the job done?",
  text = "Tell us what you need and we'll match you with a vetted Ti-Net engineer.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="bg-sun-500">
      <div className="container-page flex flex-col items-start gap-6 py-12 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-navy-950 sm:text-3xl">{title}</h2>
          <p className="mt-2 text-navy-950/80">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/request" className="btn-navy">
            Request a Service
          </Link>
          <a href={whatsappLink("Hello Ti-Net, I need help with a job.")} target="_blank" rel="noopener" className="btn-whatsapp">
            <WhatsAppIcon /> WhatsApp Us
          </a>
        </div>
      </div>
    </section>
  );
}
