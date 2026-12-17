"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { categories } from "@/data/services";
import { experienceOptions, validateApplication, type ArtisanApplication, type Errors } from "@/lib/forms";
import { whatsappLink } from "@/lib/site";

const empty: ArtisanApplication = {
  name: "",
  phone: "",
  email: "",
  location: "",
  trades: [],
  experience: "",
  certifications: "",
  about: "",
  ghanaCard: false,
  ownTools: false,
  consent: false,
};

export function JoinForm() {
  const [data, setData] = useState(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [reference, setReference] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState("");

  const set = <K extends keyof ArtisanApplication>(key: K, value: ArtisanApplication[K]) => {
    setData((d) => ({ ...d, [key]: value }));
    setErrors((e) => {
      const { [key]: _removed, ...rest } = e;
      return rest;
    });
  };

  const toggleTrade = (slug: string) =>
    set("trades", data.trades.includes(slug) ? data.trades.filter((t) => t !== slug) : [...data.trades, slug]);

  async function submit(ev: FormEvent) {
    ev.preventDefault();
    const e = validateApplication(data);
    setErrors(e);
    if (Object.keys(e).length) {
      document.getElementById(Object.keys(e)[0])?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/join", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, company: honeypot }),
      });
      const json = await res.json();
      if (res.ok && json.reference) {
        setReference(json.reference);
        setStatus("idle");
      } else if (json.errors) {
        setErrors(json.errors);
        setStatus("idle");
      } else setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  if (reference) {
    return (
      <div className="card p-8 text-center">
        <CheckCircle2 className="mx-auto size-14 text-green-600" aria-hidden />
        <h3 className="mt-4 text-2xl font-bold">Application received!</h3>
        <p className="mt-2">Your application reference is</p>
        <p className="mt-1 font-mono text-3xl font-bold tracking-wider text-navy-900">{reference}</p>
        <p className="mx-auto mt-4 max-w-md">
          Our team will review your application and call you to arrange a skills assessment.
        </p>
        <a
          href={whatsappLink(`Hello Ti-Net, here are photos of my work for application ${reference}.`)}
          target="_blank"
          rel="noopener"
          className="btn-whatsapp mt-6"
        >
          <WhatsAppIcon /> Send photos of your work
        </a>
      </div>
    );
  }

  const err = (k: string) => errors[k] && <p className="mt-1.5 text-sm text-red-600" role="alert">{errors[k]}</p>;

  return (
    <form onSubmit={submit} noValidate className="card space-y-5 p-6 sm:p-8">
      <div className="hidden" aria-hidden>
        <input tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="field-label">Full name</label>
          <input id="name" className="field" autoComplete="name" value={data.name} onChange={(e) => set("name", e.target.value)} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="phone" className="field-label">Phone number</label>
          <input id="phone" type="tel" className="field" autoComplete="tel" placeholder="024 123 4567" value={data.phone} onChange={(e) => set("phone", e.target.value)} />
          {err("phone")}
        </div>
        <div>
          <label htmlFor="email" className="field-label">Email (optional)</label>
          <input id="email" type="email" className="field" autoComplete="email" value={data.email} onChange={(e) => set("email", e.target.value)} />
          {err("email")}
        </div>
        <div>
          <label htmlFor="location" className="field-label">Where are you based?</label>
          <input id="location" className="field" placeholder="e.g. Tema, Community 25" value={data.location} onChange={(e) => set("location", e.target.value)} />
          {err("location")}
        </div>
      </div>

      <fieldset>
        <legend className="field-label">Your trade(s)</legend>
        <div id="trades" tabIndex={-1} className="grid gap-2 sm:grid-cols-2">
          {categories.filter((c) => c.slug !== "service-plans").map((c) => (
            <label
              key={c.slug}
              className={`flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-2.5 text-sm ${
                data.trades.includes(c.slug) ? "border-navy-900 bg-navy-50 font-medium text-navy-900" : "border-slate-300"
              }`}
            >
              <input type="checkbox" className="accent-navy-900" checked={data.trades.includes(c.slug)} onChange={() => toggleTrade(c.slug)} />
              {c.name}
            </label>
          ))}
        </div>
        {err("trades")}
      </fieldset>

      <div>
        <label htmlFor="experience" className="field-label">Years of experience</label>
        <select id="experience" className="field" value={data.experience} onChange={(e) => set("experience", e.target.value)}>
          <option value="">Choose…</option>
          {experienceOptions.map((o) => <option key={o}>{o}</option>)}
        </select>
        {err("experience")}
      </div>

      <div>
        <label htmlFor="certifications" className="field-label">Certificates, training or licences (optional)</label>
        <input id="certifications" className="field" placeholder="e.g. NVTI Electrical Installation, Energy Commission licence" value={data.certifications} onChange={(e) => set("certifications", e.target.value)} />
      </div>

      <div>
        <label htmlFor="about" className="field-label">Tell us about your work (optional)</label>
        <textarea id="about" rows={4} className="field" placeholder="Types of jobs you've done, companies you've worked with…" value={data.about} onChange={(e) => set("about", e.target.value)} />
      </div>

      <div className="space-y-3 text-sm">
        <label className="flex items-center gap-3">
          <input type="checkbox" className="size-5 accent-navy-900" checked={data.ghanaCard} onChange={(e) => set("ghanaCard", e.target.checked)} />
          I have a valid Ghana Card
        </label>
        <label className="flex items-center gap-3">
          <input type="checkbox" className="size-5 accent-navy-900" checked={data.ownTools} onChange={(e) => set("ownTools", e.target.checked)} />
          I have my own tools for my trade
        </label>
        <label className="flex items-start gap-3">
          <input id="consent" type="checkbox" className="mt-0.5 size-5 accent-navy-900" checked={data.consent} onChange={(e) => set("consent", e.target.checked)} />
          <span>
            I agree that Ti-Net may contact me and verify the information I provide, as described in the{" "}
            <Link href="/privacy" className="underline">Privacy Policy</Link>.
          </span>
        </label>
        {err("consent")}
      </div>

      {status === "error" && (
        <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800" role="alert">
          Sorry, we couldn&apos;t send your application. Please try again or contact us on WhatsApp.
        </p>
      )}

      <button type="submit" className="btn-primary w-full sm:w-auto sm:px-10" disabled={status === "sending"}>
        {status === "sending" ? (<><Loader2 className="size-4 animate-spin" aria-hidden /> Sending…</>) : "Submit application"}
      </button>
    </form>
  );
}
