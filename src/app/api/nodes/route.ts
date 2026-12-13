import { NextResponse } from "next/server";
import { probeAllNodes } from "@/lib/probe";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const result = await probeAllNodes();

  return NextResponse.json(result, {
    headers: {
      "Cache-Control": "public, s-maxage=60, stale-while-revalidate=120",
    },
  });
}
