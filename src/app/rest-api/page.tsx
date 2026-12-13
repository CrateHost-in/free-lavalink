import type { Metadata } from "next";
import DocsShell from "@/components/DocsShell";

export const metadata: Metadata = {
  title: "REST API Documentation | CrateHost Free Lavalink",
  description:
    "Public JSON REST API endpoint for live free Lavalink v4 node status, latency, active players, and connection details.",
  alternates: { canonical: "/rest-api" },
};

const EXAMPLE_RESPONSE = `{
  "nodes": [
    {
      "id": "cratehost-free",
      "name": "CrateHost Free (Official)",
      "featured": true,
      "region": "Europe / Global",
      "host": "lavalink-free.cratehost.in",
      "port": 443,
      "password": "https://cratehost.in",
      "secure": true,
      "version": "v4",
      "providerUrl": "https://cratehost.in/lavalink",
      "online": true,
      "latencyMs": 43,
      "lavalinkVersion": "4.3.0",
      "lavaplayer": "2.2.7",
      "sources": ["youtube", "spotify", "jiosaavn", "soundcloud"],
      "players": 17,
      "playingPlayers": 6,
      "uptimeMs": 86400000
    }
  ],
  "checkedAt": "2026-12-13T07:30:00.000Z"
}`;

export default function RestApiPage() {
  return (
    <DocsShell>
      <div className="mb-8 border-b border-[#292929] pb-6">
        <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#FF6B00]">
          Developer API
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-white">
          REST API
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#9ca3af]">
          Fetch live-probed public Lavalink v4 nodes directly as JSON to
          auto-select healthy nodes in your Discord bot or monitoring script.
        </p>
      </div>

      <div className="space-y-8">
        <section className="rounded-2xl border border-[#292929] bg-[#151515] p-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-md bg-emerald-500/15 px-2.5 py-1 font-mono text-xs font-semibold text-emerald-400">
              GET
            </span>
            <code className="font-mono text-sm text-white">
              https://free-lavalink.cratehost.in/api/nodes
            </code>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-[#9ca3af]">
            Probes every node listed in{" "}
            <code className="text-neutral-200">nodes/*.md</code> against{" "}
            <code className="text-neutral-200">/v4/info</code> and{" "}
            <code className="text-neutral-200">/v4/stats</code> with a 5-second
            timeout. Responses are edge-cached for 60 seconds (
            <code className="text-neutral-200">s-maxage=60</code>).
          </p>

          <h2 className="mt-6 text-sm font-semibold text-white">cURL</h2>
          <pre className="mt-2 overflow-x-auto rounded-xl border border-[#292929] bg-[#080808] p-4 font-mono text-xs text-neutral-200">
            <code>curl -s https://free-lavalink.cratehost.in/api/nodes</code>
          </pre>

          <h2 className="mt-6 text-sm font-semibold text-white">
            Example Response
          </h2>
          <pre className="mt-2 overflow-x-auto rounded-xl border border-[#292929] bg-[#080808] p-4 font-mono text-xs leading-relaxed text-neutral-200">
            <code>{EXAMPLE_RESPONSE}</code>
          </pre>
        </section>

        <section className="rounded-2xl border border-[#292929] bg-[#151515] p-6">
          <h2 className="text-base font-semibold text-white">
            Auto-Select Lowest Latency Node (Node.js)
          </h2>
          <pre className="mt-3 overflow-x-auto rounded-xl border border-[#292929] bg-[#080808] p-4 font-mono text-xs leading-relaxed text-neutral-200">
            <code>{`const res = await fetch("https://free-lavalink.cratehost.in/api/nodes");
const { nodes } = await res.json();

const healthy = nodes
  .filter((n) => n.online && n.secure)
  .sort((a, b) => (a.latencyMs ?? 9999) - (b.latencyMs ?? 9999));

console.log("Best node:", healthy[0]);`}</code>
          </pre>
        </section>
      </div>
    </DocsShell>
  );
}
