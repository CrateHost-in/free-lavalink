import type { Metadata } from "next";
import DocsShell from "@/components/DocsShell";
import NodeListView from "@/components/NodeListView";
import { probeAllNodes } from "@/lib/probe";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "SSL Lavalink v4 Nodes (Port 443) | CrateHost Free Lavalink",
  description:
    "Live-checked free public SSL (HTTPS/WSS port 443) Lavalink v4 nodes for Discord music bots.",
  alternates: { canonical: "/ssl" },
};

export default async function SslNodesPage() {
  const { nodes, checkedAt } = await probeAllNodes();
  const sslNodes = nodes.filter((n) => n.secure);

  return (
    <DocsShell checkedAt={checkedAt}>
      <div className="mb-8 border-b border-[#292929] pb-6">
        <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#FF6B00]">
          Encrypted · Port 443
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-white">
          SSL Lavalink v4 Nodes
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#9ca3af]">
          Public Lavalink v4 nodes served over TLS (`https://` / `wss://` on port
          443). Always set <code className="text-neutral-200">secure: true</code>{" "}
          in your client config.
        </p>
      </div>

      <NodeListView initialNodes={sslNodes} filterSsl="ssl" />
    </DocsShell>
  );
}
