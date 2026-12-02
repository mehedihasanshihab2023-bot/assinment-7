import { NextResponse } from "next/server";
import { MongoClient } from "mongodb";

export const dynamic = "force-dynamic";

/** Temporary diagnostics endpoint (requires a token derived from the auth secret). */
export async function GET(request: Request) {
  const token = process.env.BETTER_AUTH_SECRET?.slice(0, 8);
  const provided = new URL(request.url).searchParams.get("k");
  if (!token || provided !== token) {
    return new NextResponse("Not found", { status: 404 });
  }

  const uri = process.env.BETTER_AUTH_MONGODB_URI;
  if (!uri) {
    return NextResponse.json({ ok: false, error: "missing BETTER_AUTH_MONGODB_URI" });
  }

  const host = uri.replace(/\/\/[^@]*@/, "//***@").split("?")[0];
  const client = new MongoClient(uri, { serverSelectionTimeoutMS: 8000 });

  try {
    await client.connect();
    const db = client.db(process.env.BETTER_AUTH_MONGODB_DB || "bazardor");
    await db.command({ ping: 1 });
    const users = await db.collection("user").countDocuments();
    const probe = db.collection("__healthcheck");
    await probe.insertOne({ at: new Date() });
    const inserted = await probe.countDocuments();
    await probe.deleteMany({});
    return NextResponse.json({ ok: true, host, users, inserted });
  } catch (error) {
    const err = error as Error & { code?: unknown; codeName?: string };
    return NextResponse.json({
      ok: false,
      name: err?.name,
      code: err?.code,
      codeName: err?.codeName,
      error: err?.message,
      host,
    });
  } finally {
    await client.close().catch(() => {});
  }
}
