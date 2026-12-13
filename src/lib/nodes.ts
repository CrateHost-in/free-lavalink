import fs from "fs";
import path from "path";
import matter from "gray-matter";

export interface NodeSeed {
  id: string;
  name: string;
  featured: boolean;
  region: string;
  host: string;
  port: number;
  password: string;
  secure: boolean;
  version: string;
  providerUrl: string;
  maintainer: string;
  notes?: string;
}

export interface PublicLavalinkNode extends NodeSeed {
  online: boolean;
  latencyMs: number | null;
  lavalinkVersion: string | null;
  lavaplayer: string | null;
  sources: string[];
  players: number | null;
  playingPlayers: number | null;
  uptimeMs: number | null;
}

const BLOCKED_HOST =
  /^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|169\.254\.|0\.0\.0\.0|::1)/i;

export function isSafeHost(host: string): boolean {
  const trimmed = host.trim();
  if (!trimmed || trimmed.includes("/") || trimmed.includes("@")) return false;
  return !BLOCKED_HOST.test(trimmed);
}

export function loadNodeSeeds(): NodeSeed[] {
  const nodesDir = path.join(process.cwd(), "nodes");
  if (!fs.existsSync(nodesDir)) return [];

  const files = fs.readdirSync(nodesDir).filter((f) => f.endsWith(".md"));
  const seeds: NodeSeed[] = [];

  for (const file of files) {
    try {
      const raw = fs.readFileSync(path.join(nodesDir, file), "utf8");
      const { data, content } = matter(raw);
      if (!data.id || !data.host || !data.password) continue;
      if (!isSafeHost(String(data.host))) continue;

      seeds.push({
        id: String(data.id),
        name: String(data.name || data.id),
        featured: Boolean(data.featured),
        region: String(data.region || "Global"),
        host: String(data.host),
        port: Number(data.port || (data.secure === false ? 80 : 443)),
        password: String(data.password),
        secure: data.secure !== false,
        version: String(data.version || "v4"),
        providerUrl: String(data.providerUrl || "https://cratehost.in"),
        maintainer: String(data.maintainer || "Community"),
        notes: content.trim() || undefined,
      });
    } catch {
      // Skip malformed markdown files
    }
  }

  return seeds.sort((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    return a.name.localeCompare(b.name);
  });
}
