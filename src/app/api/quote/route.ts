import { NextResponse } from "next/server";

type QuoteBody = {
  name?: string;
  phone?: string;
  city?: string;
  product?: string;
  amount?: string;
  tenure?: string;
  employment?: string;
  notes?: string;
};

export async function POST(request: Request) {
  let body: QuoteBody;
  try {
    body = (await request.json()) as QuoteBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const name = body.name?.trim() ?? "";
  const phoneDigits = (body.phone ?? "").replace(/\D/g, "").slice(-10);
  const city = body.city?.trim() ?? "";

  if (!name || !/^[6-9]\d{9}$/.test(phoneDigits) || !city) {
    return NextResponse.json(
      { error: "Name, valid phone, and city are required." },
      { status: 400 },
    );
  }

  // Local/mock persistence for now — swap for CRM/WhatsApp webhook later.
  console.info("[karm-quote]", {
    at: new Date().toISOString(),
    name,
    phone: phoneDigits,
    city,
    product: body.product,
    amount: body.amount,
    tenure: body.tenure,
    employment: body.employment,
    notes: body.notes,
  });

  return NextResponse.json({
    ok: true,
    reference: `KF-${Date.now().toString(36).toUpperCase()}`,
  });
}
