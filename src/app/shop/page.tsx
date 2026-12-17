import type { Metadata } from "next";
import { Cable, CircuitBoard, Fan, Lightbulb, ShieldCheck, Sun, ToggleLeft, Wrench } from "lucide-react";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Electrical Materials & Accessories",
  description: "Ti-Net deals in quality electrical materials and accessories: cables, breakers, sockets, lighting, AC units, CCTV kits and solar components.",
};

const groups = [
  { icon: Cable, name: "Cables & wires", items: ["Single & multi-core cables", "Armoured cables", "Flexible cords", "Conduits & trunking"] },
  { icon: CircuitBoard, name: "Protection & distribution", items: ["Circuit breakers (MCB, RCD)", "Distribution boards", "Changeover switches", "Surge protectors"] },
  { icon: ToggleLeft, name: "Switches & sockets", items: ["Switches & dimmers", "Sockets & USB sockets", "Industrial plugs", "Extension boards"] },
  { icon: Lightbulb, name: "Lighting", items: ["LED bulbs & tubes", "Panel & downlights", "Flood & security lights", "Ceiling fans"] },
  { icon: Fan, name: "Air conditioning", items: ["Split & window AC units", "Copper pipes & insulation", "AC brackets", "Refrigerant gas"] },
  { icon: ShieldCheck, name: "Security", items: ["CCTV cameras & DVR/NVR kits", "Electric fence energisers & wire", "Alarms & sensors", "Video doorbells"] },
  { icon: Sun, name: "Solar & backup", items: ["Solar panels", "Inverters", "Batteries", "Charge controllers"] },
  { icon: Wrench, name: "Accessories", items: ["Earthing rods & clamps", "Cable lugs & glands", "Insulation tape & fixings", "Meters & testers"] },
];

export default function ShopPage() {
  return (
    <>
      <PageHero eyebrow="Materials" title="Quality electrical materials & accessories">
        Ti-Net deals in genuine, quality-checked electrical materials for engineers, contractors and homeowners. Ask for
        prices and availability on WhatsApp.
      </PageHero>
      <section className="py-16">
        <div className="container-page">
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {groups.map((g) => (
              <li key={g.name} className="card flex flex-col">
                <g.icon className="size-8 text-sun-600" aria-hidden />
                <h2 className="mt-3 text-lg font-semibold">{g.name}</h2>
                <ul className="mt-3 space-y-1 text-sm">
                  {g.items.map((i) => <li key={i}>{i}</li>)}
                </ul>
                <a
                  href={whatsappLink(`Hello Ti-Net, I'd like a price for ${g.name.toLowerCase()}: `)}
                  target="_blank"
                  rel="noopener"
                  className="btn mt-5 border border-[#25D366] text-[#128C4B] hover:bg-[#25D366]/10 sm:mt-auto"
                >
                  <WhatsAppIcon className="size-4" /> Ask for price
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-10 rounded-3xl bg-navy-50 p-8">
            <h2 className="text-xl font-bold">Have a materials list?</h2>
            <p className="mt-2">Send us your list or a photo of it, and we&apos;ll send back a full quotation.</p>
            <a href={whatsappLink("Hello Ti-Net, please quote for this materials list: ")} target="_blank" rel="noopener" className="btn-whatsapp mt-5">
              <WhatsAppIcon /> Send your list on WhatsApp
            </a>
          </div>
        </div>
      </section>
      <CtaBand title="Need it installed too?" text="Our engineers can supply and install, so it's one job and one point of contact." />
    </>
  );
}
