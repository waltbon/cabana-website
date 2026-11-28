import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { findLeadByEmail, markReservado } from "@/lib/contact/leads";
import { preparationEmail, sendMail } from "@/lib/contact/mail";
import { safeSecretMatch } from "@/lib/contact/token";

export const maxDuration = 30;

const bookingSchema = z.object({
  email: z.string().email(),
  fecha: z.string().min(1).max(80),
  hora: z.string().min(1).max(40),
  zona: z.string().min(1).max(80),
  enlaceVideollamada: z.string().url(),
  enlaceCambio: z.string().url(),
});

/**
 * POST /api/agenda — called by the scheduling tool (or an automation on
 * Google Calendar) when someone books. Header `x-webhook-secret` must match
 * AGENDA_WEBHOOK_SECRET. Marks the contact "reservado" and sends email 2.
 */
export async function POST(req: NextRequest) {
  if (!safeSecretMatch(req.headers.get("x-webhook-secret"), process.env.AGENDA_WEBHOOK_SECRET)) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  const parsed = bookingSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ ok: false }, { status: 400 });
  const b = parsed.data;

  const lead = await findLeadByEmail(b.email);
  if (!lead) return NextResponse.json({ ok: false, reason: "no-contact" }, { status: 404 });

  const nombre = lead.name.replace(/^Lead:\s*/, "").split(" - ")[0].split(" ")[0];
  try {
    await markReservado(lead.id, `${b.fecha} ${b.hora} (${b.zona})`);
    await sendMail({
      to: b.email,
      ...preparationEmail({ nombre, ...b }),
      tag: "contacto-preparacion",
    });
  } catch (error) {
    console.error("Agenda webhook failed", error);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
