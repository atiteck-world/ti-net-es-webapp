"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { categories } from "@/data/services";
import { timeOptions, urgencyOptions, validateRequest, type Errors, type ServiceRequest } from "@/lib/forms";
import { site, whatsappLink } from "@/lib/site";

const steps = [
  { title: "The job", fields: ["service", "description"] },
  { title: "Where & when", fields: ["area", "gpsAddress", "urgency", "date", "time"] },
  { title: "Your details", fields: ["name", "phone", "email", "whatsapp"] },
] as const;

const empty: ServiceRequest = {
  service: "",
  description: "",
  area: "",
  gpsAddress: "",
  date: "",
  time: "any",
  urgency: "",
  name: "",
  phone: "",
  email: "",
  whatsapp: true,
};

function serviceLabel(slug: string) {
  for (const c of categories) {
    const s = c.services.find((x) => x.slug === slug);
    if (s) return s.name;
  }
  return "Other / not sure";
}

export function RequestForm({ initialService = "" }: { initialService?: string }) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<ServiceRequest>({ ...empty, service: initialService });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [reference, setReference] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState("");

  const set = <K extends keyof ServiceRequest>(key: K, value: ServiceRequest[K]) => {
    setData((d) => ({ ...d, [key]: value }));
    setErrors((e) => {
      const { [key]: _removed, ...rest } = e;
      return rest;
    });
  };

  function stepErrors(i: number) {
    const all = validateRequest(data);
    const fields = steps[i].fields as readonly string[];
    return Object.fromEntries(Object.entries(all).filter(([k]) => fields.includes(k)));
  }

  function next() {
    const e = stepErrors(step);
    setErrors(e);
    if (Object.keys(e).length === 0) setStep((s) => s + 1);
  }

  async function submit(ev: FormEvent) {
    ev.preventDefault();
    if (step < steps.length - 1) return next();

    const e = validateRequest(data);
    if (Object.keys(e).length) {
      setErrors(e);
      const firstBad = steps.findIndex((s) => s.fields.some((f) => f in e));
      if (firstBad >= 0) setStep(firstBad);
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, company: honeypot }),
      });
      const json = await res.json();
      if (res.ok && json.reference) {
        setReference(json.reference);
        setStatus("idle");
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (json.errors) {
        setErrors(json.errors);
        setStatus("idle");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const whatsappSummary = `Hello Ti-Net, I'd like to request: ${serviceLabel(data.service)}.
Job: ${data.description}
Area: ${data.area}${data.gpsAddress ? ` (GPS: ${data.gpsAddress})` : ""}
Name: ${data.name}`;

  if (reference) {
    return (
      <div className="card p-8 text-center sm:p-10">
        <CheckCircle2 className="mx-auto size-14 text-green-600" aria-hidden />
        <h2 className="mt-4 text-2xl font-bold">Request received. Thank you, {data.name.split(" ")[0]}!</h2>
        <p className="mt-2">Your reference number is</p>
        <p className="mt-1 font-mono text-3xl font-bold tracking-wider text-navy-900">{reference}</p>
        <p className="mx-auto mt-4 max-w-md">
          A Ti-Net coordinator will contact you on <strong>{data.phone}</strong>{" "}
          {data.urgency === "emergency" ? "as soon as possible" : "within one working day"} to confirm the details and
          arrange a visit.
        </p>
        <div className="mx-auto mt-8 max-w-md rounded-2xl bg-navy-50 p-5 text-left text-sm">
          <p className="font-semibold text-navy-900">Speed things up: send us photos</p>
          <p className="mt-1">Photos of the problem help us send the right engineer with the right materials.</p>
          <a
            href={whatsappLink(`Hello Ti-Net, here are photos for my request ${reference}.`)}
            target="_blank"
            rel="noopener"
            className="btn-whatsapp mt-4 w-full"
          >
            <WhatsAppIcon /> Send photos on WhatsApp
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="card p-6 sm:p-8">
      {/* Progress */}
      <ol className="mb-8 grid grid-cols-3 gap-2" aria-label="Progress">
        {steps.map((s, i) => (
          <li key={s.title}>
            <div className={`h-1.5 rounded-full ${i <= step ? "bg-sun-500" : "bg-slate-200"}`} />
            <p className={`mt-2 text-xs font-semibold ${i === step ? "text-navy-900" : "text-slate-400"}`}>
              <span className="sr-only">{i < step ? "Completed: " : i === step ? "Current: " : ""}</span>
              {i + 1}. {s.title}
            </p>
          </li>
        ))}
      </ol>

      {/* Honeypot */}
      <div className="hidden" aria-hidden>
        <label>
          Company <input tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
        </label>
      </div>

      {step === 0 && (
        <div className="space-y-5">
          <Field label="What service do you need?" error={errors.service} id="service">
            <select id="service" className="field" value={data.service} onChange={(e) => set("service", e.target.value)}>
              <option value="">Choose a service…</option>
              {categories.map((c) => (
                <optgroup key={c.slug} label={c.name}>
                  {c.services.map((s) => (
                    <option key={s.slug} value={s.slug}>
                      {s.name}
                    </option>
                  ))}
                </optgroup>
              ))}
              <optgroup label="Other">
                <option value="other">Something else / not sure</option>
              </optgroup>
            </select>
          </Field>
          <Field label="Describe the job" error={errors.description} id="description" hint="What's the problem, how big is the job, and anything else we should know.">
            <textarea
              id="description"
              rows={5}
              className="field"
              placeholder="e.g. My bedroom AC is running but not cooling. It's a 1.5HP split unit, about 4 years old."
              value={data.description}
              onChange={(e) => set("description", e.target.value)}
            />
          </Field>
        </div>
      )}

      {step === 1 && (
        <div className="space-y-5">
          <Field label="Town / area" error={errors.area} id="area">
            <input
              id="area"
              className="field"
              placeholder="e.g. East Legon, Accra"
              autoComplete="address-level2"
              value={data.area}
              onChange={(e) => set("area", e.target.value)}
            />
          </Field>
          <Field label="GhanaPost GPS digital address (optional)" id="gpsAddress" hint="Helps our engineer find you faster.">
            <input
              id="gpsAddress"
              className="field uppercase"
              placeholder="e.g. GA-123-4567"
              value={data.gpsAddress}
              onChange={(e) => set("gpsAddress", e.target.value)}
            />
          </Field>
          <fieldset>
            <legend className="field-label">How soon do you need help?</legend>
            <div className="grid gap-2 sm:grid-cols-3">
              {urgencyOptions.map((o) => (
                <label
                  key={o.value}
                  className={`flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium ${
                    data.urgency === o.value ? "border-navy-900 bg-navy-50 text-navy-900" : "border-slate-300"
                  }`}
                >
                  <input
                    type="radio"
                    name="urgency"
                    value={o.value}
                    checked={data.urgency === o.value}
                    onChange={() => set("urgency", o.value)}
                    className="accent-navy-900"
                  />
                  {o.label}
                </label>
              ))}
            </div>
            {errors.urgency && <p className="mt-1.5 text-sm text-red-600">{errors.urgency}</p>}
          </fieldset>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Preferred date (optional)" id="date">
              <input
                id="date"
                type="date"
                className="field"
                min={new Date().toISOString().slice(0, 10)}
                value={data.date}
                onChange={(e) => set("date", e.target.value)}
              />
            </Field>
            <Field label="Preferred time" id="time">
              <select id="time" className="field" value={data.time} onChange={(e) => set("time", e.target.value)}>
                {timeOptions.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </Field>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-5">
          <Field label="Your name" error={errors.name} id="name">
            <input id="name" className="field" autoComplete="name" value={data.name} onChange={(e) => set("name", e.target.value)} />
          </Field>
          <Field label="Phone number" error={errors.phone} id="phone">
            <input
              id="phone"
              type="tel"
              inputMode="tel"
              className="field"
              placeholder="024 123 4567"
              autoComplete="tel"
              value={data.phone}
              onChange={(e) => set("phone", e.target.value)}
            />
          </Field>
          <label className="flex items-center gap-3 text-sm">
            <input type="checkbox" className="size-5 accent-navy-900" checked={data.whatsapp} onChange={(e) => set("whatsapp", e.target.checked)} />
            You can reach me on WhatsApp on this number
          </label>
          <Field label="Email (optional)" error={errors.email} id="email">
            <input id="email" type="email" className="field" autoComplete="email" value={data.email} onChange={(e) => set("email", e.target.value)} />
          </Field>
          <p className="text-xs text-slate-500">
            We use your details only to handle this request. See our{" "}
            <a href="/privacy" className="underline">Privacy Policy</a>.
          </p>
        </div>
      )}

      {status === "error" && (
        <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800" role="alert">
          Sorry, we couldn&apos;t send your request. Please try again, call{" "}
          <a href={`tel:${site.phones[0].tel}`} className="font-semibold underline">{site.phones[0].display}</a>, or{" "}
          <a href={whatsappLink(whatsappSummary)} target="_blank" rel="noopener" className="font-semibold underline">
            send it on WhatsApp
          </a>
          .
        </div>
      )}

      <div className="mt-8 flex items-center justify-between gap-3">
        {step > 0 ? (
          <button type="button" onClick={() => setStep((s) => s - 1)} className="btn text-navy-900 hover:bg-navy-50">
            <ArrowLeft className="size-4" aria-hidden /> Back
          </button>
        ) : (
          <span />
        )}
        <button type="submit" className="btn-primary px-8" disabled={status === "sending"}>
          {step < steps.length - 1 ? (
            <>
              Continue <ArrowRight className="size-4" aria-hidden />
            </>
          ) : status === "sending" ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden /> Sending…
            </>
          ) : (
            "Submit request"
          )}
        </button>
      </div>
    </form>
  );
}

function Field({ label, id, error, hint, children }: { label: string; id: string; error?: string; hint?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      {hint && <p className="-mt-1 mb-1.5 text-xs text-slate-500">{hint}</p>}
      {children}
      {error && (
        <p className="mt-1.5 text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
