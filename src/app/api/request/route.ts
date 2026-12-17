import { NextResponse } from "next/server";
import { allServices } from "@/data/services";
import { deliver, makeReference } from "@/lib/deliver";
import { timeOptions, urgencyOptions, validateRequest, type ServiceRequest } from "@/lib/forms";

const str = (v: unknown, max = 500) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real users never fill this hidden field.
  if (str(body.company)) return NextResponse.json({ reference: makeReference() });

  const data: ServiceRequest = {
    service: str(body.service, 100),
    description: str(body.description, 2000),
    area: str(body.area, 200),
    gpsAddress: str(body.gpsAddress, 30),
    date: str(body.date, 20),
    time: str(body.time, 20),
    urgency: str(body.urgency, 20),
    name: str(body.name, 120),
    phone: str(body.phone, 30),
    email: str(body.email, 200),
    whatsapp: body.whatsapp === true,
  };

  const errors = validateRequest(data);
  if (Object.keys(errors).length) return NextResponse.json({ errors }, { status: 422 });

  const service = allServices.find((s) => s.slug === data.service);
  const serviceName = service ? `${service.name} (${service.category.name})` : "Other / not sure";
  const reference = makeReference();
  const urgencyLabel = urgencyOptions.find((o) => o.value === data.urgency)?.label ?? data.urgency;
  const timeLabel = data.time ? (timeOptions.find((o) => o.value === data.time)?.label ?? data.time) : "";

  const ok = await deliver(
    "service-request",
    `[${reference}] ${data.urgency === "emergency" ? "URGENT " : ""}Service request: ${serviceName} in ${data.area}`,
    [
      ["Reference", reference],
      ["Service", serviceName],
      ["Job description", data.description],
      ["Area / town", data.area],
      ["GhanaPost GPS", data.gpsAddress],
      ["Urgency", urgencyLabel],
      ["Preferred date", data.date],
      ["Preferred time", timeLabel],
      ["Name", data.name],
      ["Phone", data.phone],
      ["Reachable on WhatsApp", data.whatsapp ? "Yes" : "No"],
      ["Email", data.email],
    ],
    { reference, ...data, serviceName },
    {
      env: "GOOGLE_FORM_REQUEST",
      values: {
        reference,
        service: serviceName,
        description: data.description,
        area: data.area,
        gpsAddress: data.gpsAddress,
        urgency: urgencyLabel,
        date: data.date,
        time: timeLabel,
        name: data.name,
        phone: data.phone,
        whatsapp: data.whatsapp ? "Yes" : "No",
        email: data.email,
      },
    },
  );

  if (!ok) return NextResponse.json({ error: "We couldn't send your request right now." }, { status: 502 });
  return NextResponse.json({ reference });
}
