import { NextResponse } from "next/server";
import { categories } from "@/data/services";
import { deliver, makeReference } from "@/lib/deliver";
import { validateApplication, type ArtisanApplication } from "@/lib/forms";

const str = (v: unknown, max = 500) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const tradeNames = new Map(categories.map((c) => [c.slug, c.name]));

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (str(body.company)) return NextResponse.json({ reference: makeReference("TA") });

  const data: ArtisanApplication = {
    name: str(body.name, 120),
    phone: str(body.phone, 30),
    email: str(body.email, 200),
    location: str(body.location, 200),
    trades: Array.isArray(body.trades) ? body.trades.filter((t): t is string => typeof t === "string" && tradeNames.has(t)) : [],
    experience: str(body.experience, 40),
    certifications: str(body.certifications, 1000),
    about: str(body.about, 2000),
    ghanaCard: body.ghanaCard === true,
    ownTools: body.ownTools === true,
    consent: body.consent === true,
  };

  const errors = validateApplication(data);
  if (Object.keys(errors).length) return NextResponse.json({ errors }, { status: 422 });

  const reference = makeReference("TA");
  const trades = data.trades.map((t) => tradeNames.get(t)).join(", ");

  const ok = await deliver(
    "artisan-application",
    `[${reference}] Artisan application: ${data.name} (${trades})`,
    [
      ["Reference", reference],
      ["Name", data.name],
      ["Phone", data.phone],
      ["Email", data.email],
      ["Based in", data.location],
      ["Trades", trades],
      ["Experience", data.experience],
      ["Certifications / training", data.certifications],
      ["About their work", data.about],
      ["Has Ghana Card", data.ghanaCard ? "Yes" : "No"],
      ["Has own tools", data.ownTools ? "Yes" : "No"],
    ],
    { reference, ...data, trades },
    {
      env: "GOOGLE_FORM_JOIN",
      values: {
        reference,
        name: data.name,
        phone: data.phone,
        email: data.email,
        location: data.location,
        trades,
        experience: data.experience,
        certifications: data.certifications,
        about: data.about,
        ghanaCard: data.ghanaCard ? "Yes" : "No",
        ownTools: data.ownTools ? "Yes" : "No",
      },
    },
  );

  if (!ok) return NextResponse.json({ error: "We couldn't send your application right now." }, { status: 502 });
  return NextResponse.json({ reference });
}
