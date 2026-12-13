import fs from "fs";
import path from "path";
import matter from "gray-matter";

const BLOCKED_HOST =
  /^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|169\.254\.|0\.0\.0\.0|::1)/i;

function isSafeHost(host) {
  const trimmed = String(host || "").trim();
  if (!trimmed || trimmed.includes("/") || trimmed.includes("@")) return false;
  return !BLOCKED_HOST.test(trimmed);
}

const nodesDir = path.join(process.cwd(), "nodes");
const outFile = path.join(process.cwd(), "src", "lib", "nodes-data.json");

const files = fs.existsSync(nodesDir)
  ? fs.readdirSync(nodesDir).filter((f) => f.endsWith(".md"))
  : [];

const seeds = [];
for (const file of files) {
  const raw = fs.readFileSync(path.join(nodesDir, file), "utf8");
  const { data, content } = matter(raw);
  if (!data.id || !data.host || !data.password) continue;
  if (!isSafeHost(data.host)) continue;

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
}

seeds.sort((a, b) => {
  if (a.featured !== b.featured) return a.featured ? -1 : 1;
  return a.name.localeCompare(b.name);
});

fs.writeFileSync(outFile, JSON.stringify(seeds, null, 2) + "\n");
console.log(`Synced ${seeds.length} nodes to src/lib/nodes-data.json`);
