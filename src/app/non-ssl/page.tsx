import type { Metadata } from "next";
import DocsShell from "@/components/DocsShell";
import NodeListView from "@/components/NodeListView";
import { probeAllNodes } from "@/lib/probe";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Non-SSL Lavalink v4 Nodes (HTTP/WS) | CrateHost Free Lavalink",
  description:
    "Live-checked free public Non-SSL (HTTP/WS) Lavalink v4 nodes for Discord music bots and local testing.",
  alternates: { canonical: "/non-ssl" },
};

export default async function NonSslNodesPage() {
  const { nodes, checkedAt } = await probeAllNodes();
  const nonSslNodes = nodes.filter((n) => !n.secure);

  return (
    <DocsShell checkedAt={checkedAt}>
      <div className="mb-8 border-b border-[#292929] pb-6">
        <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#FF6B00]">
          Unencrypted · HTTP / WS
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Non-SSL Lavalink v4 Nodes
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#9ca3af]">
          Public Lavalink v4 nodes running without TLS (<code className="text-neutral-200">secure: false</code>).
          Recommended only when your host or client cannot use TLS on port 443.
        </p>
      </div>

      <NodeListView
        initialNodes={nonSslNodes}
        filterSsl="non-ssl"
        emptyTitle="No Non-SSL nodes currently listed"
        emptyDescription="All currently active community nodes use SSL (port 443). If you host a public Non-SSL Lavalink v4 node, submit a Pull Request with secure: false."
      />
    </DocsShell>
  );
}
