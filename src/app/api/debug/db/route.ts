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
    await client
      .db(process.env.BETTER_AUTH_MONGODB_DB || "bazardor")
      .command({ ping: 1 });
    return NextResponse.json({ ok: true, host });
  } catch (error) {
    const err = error as Error;
    return NextResponse.json({
      ok: false,
      name: err?.name,
      error: err?.message,
      host,
    });
  } finally {
    await client.close().catch(() => {});
  }
}
