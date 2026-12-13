import { NextResponse } from "next/server";
import { loadNodeSeeds, type NodeSeed, type PublicLavalinkNode } from "@/lib/nodes";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function probeNode(node: NodeSeed): Promise<PublicLavalinkNode> {
  const proto = node.secure ? "https" : "http";
  const omitPort =
    (node.secure && node.port === 443) || (!node.secure && node.port === 80);
  const base = `${proto}://${node.host}${omitPort ? "" : `:${node.port}`}`;
  const headers = {
    Authorization: node.password,
    "User-Agent": "CrateHost-FreeLavalink/1.0",
  };

  const startedAt = Date.now();
  let online = false;
  let latencyMs: number | null = null;
  let lavalinkVersion: string | null = null;
  let lavaplayer: string | null = null;
  let sources: string[] = [];
  let players: number | null = null;
  let playingPlayers: number | null = null;
  let uptimeMs: number | null = null;

  try {
    const [infoRes, statsRes] = await Promise.allSettled([
      fetch(`${base}/v4/info`, {
        headers,
        signal: AbortSignal.timeout(5000),
        cache: "no-store",
      }),
      fetch(`${base}/v4/stats`, {
        headers,
        signal: AbortSignal.timeout(5000),
        cache: "no-store",
      }),
    ]);

    if (infoRes.status === "fulfilled" && infoRes.value.ok) {
      online = true;
      latencyMs = Date.now() - startedAt;
      const info = (await infoRes.value.json()) as {
        version?: { semver?: string };
        lavaplayer?: string;
        sourceManagers?: string[];
      };
      lavalinkVersion = info.version?.semver ?? null;
      lavaplayer = info.lavaplayer ?? null;
      sources = Array.isArray(info.sourceManagers) ? info.sourceManagers : [];
    }

    if (statsRes.status === "fulfilled" && statsRes.value.ok) {
      if (!online) {
        online = true;
        latencyMs = Date.now() - startedAt;
      }
      const stats = (await statsRes.value.json()) as {
        players?: number;
        playingPlayers?: number;
        uptime?: number;
      };
      players = typeof stats.players === "number" ? stats.players : null;
      playingPlayers =
        typeof stats.playingPlayers === "number" ? stats.playingPlayers : null;
      uptimeMs = typeof stats.uptime === "number" ? stats.uptime : null;
    }
  } catch {
    online = false;
  }

  return {
    ...node,
    online,
    latencyMs,
    lavalinkVersion,
    lavaplayer,
    sources,
    players,
    playingPlayers,
    uptimeMs,
  };
}

export async function GET() {
  const seeds = loadNodeSeeds();
  const nodes = await Promise.all(seeds.map(probeNode));

  return NextResponse.json(
    {
      nodes,
      checkedAt: new Date().toISOString(),
    },
    {
      headers: {
        "Cache-Control": "public, s-maxage=60, stale-while-revalidate=120",
      },
    }
  );
}
