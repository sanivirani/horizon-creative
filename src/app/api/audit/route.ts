import { getDb } from "@/lib/mongodb";
import { validate } from "@/lib/audit";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const { data, errors } = validate(body);

  // Bots fill hidden fields. Pretend it worked, store nothing.
  if (data.company_url) return Response.json({ ok: true });

  if (Object.keys(errors).length) {
    return Response.json({ ok: false, errors }, { status: 422 });
  }

  if (!process.env.MONGODB_URI) {
    console.error("Audit request received but MONGODB_URI is not set");
    return Response.json(
      { ok: false, error: "Our form is being set up. Please email or WhatsApp us instead." },
      { status: 503 },
    );
  }

  try {
    const db = await getDb();
    const { company_url: _honeypot, ...lead } = data;
    void _honeypot;
    await db.collection("audit_requests").insertOne({
      ...lead,
      status: "new",
      source: "website",
      userAgent: request.headers.get("user-agent")?.slice(0, 300) ?? "",
      createdAt: new Date(),
    });
    return Response.json({ ok: true });
  } catch (err) {
    console.error("Failed to save audit request", err);
    return Response.json(
      { ok: false, error: "Something went wrong. Please email or WhatsApp us instead." },
      { status: 500 },
    );
  }
}
