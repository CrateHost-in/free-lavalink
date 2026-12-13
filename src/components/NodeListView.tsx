"use client";

import { useCallback, useMemo, useState } from "react";
import Link from "next/link";
import {
  Check,
  Code2,
  Copy,
  ExternalLink,
  GitPullRequest,
  RefreshCw,
  Search,
  Wifi,
  WifiOff,
} from "lucide-react";
import type { NodeSeed, PublicLavalinkNode } from "@/lib/nodes";

type SnippetTab = "shoukaku" | "poru" | "wavelink" | "json";

const REPO_URL = "https://github.com/CrateHost-in/free-lavalink";

function formatUptime(ms: number | null): string {
  if (!ms || ms <= 0) return "—";
  const sec = Math.floor(ms / 1000);
  const d = Math.floor(sec / 86400);
  const h = Math.floor((sec % 86400) / 3600);
  const m = Math.floor((sec % 3600) / 60);
  if (d > 0) return `${d}d ${h}h`;
  if (h > 0) return `${h}h ${m}m`;
  return `${m}m`;
}

function buildSnippet(tab: SnippetTab, node: NodeSeed): string {
  const proto = node.secure ? "https" : "http";
  switch (tab) {
    case "shoukaku":
      return `const nodes = [
  {
    name: "${node.name}",
    url: "${node.host}:${node.port}",
    auth: "${node.password}",
    secure: ${node.secure},
  },
];`;
    case "poru":
      return `const nodes = [
  {
    name: "${node.name}",
    host: "${node.host}",
    port: ${node.port},
    password: "${node.password}",
    secure: ${node.secure},
  },
];`;
    case "wavelink":
      return `nodes = [
    wavelink.Node(
        uri="${proto}://${node.host}:${node.port}",
        password="${node.password}",
    )
]`;
    case "json":
      return JSON.stringify(
        {
          identifier: node.name,
          host: node.host,
          port: node.port,
          password: node.password,
          secure: node.secure,
          restVersion: node.version,
        },
        null,
        2
      );
  }
}

export default function NodeListView({
  initialNodes,
  filterSsl,
  emptyTitle,
  emptyDescription,
}: {
  initialNodes: PublicLavalinkNode[];
  filterSsl?: "ssl" | "non-ssl";
  emptyTitle?: string;
  emptyDescription?: string;
}) {
  const [nodes, setNodes] = useState<PublicLavalinkNode[]>(initialNodes);
  const [loading, setLoading] = useState(false);
  const [regionFilter, setRegionFilter] = useState<string>("All");
  const [onlineOnly, setOnlineOnly] = useState(false);
  const [query, setQuery] = useState("");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [snippetTab, setSnippetTab] = useState<SnippetTab>("shoukaku");
  const [selectedNodeId, setSelectedNodeId] = useState<string>(
    initialNodes[0]?.id ?? ""
  );

  const loadNodes = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/nodes", { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as {
          nodes: PublicLavalinkNode[];
          checkedAt: string;
        };
        if (Array.isArray(data.nodes)) {
          const filtered =
            filterSsl === "ssl"
              ? data.nodes.filter((n) => n.secure)
              : filterSsl === "non-ssl"
              ? data.nodes.filter((n) => !n.secure)
              : data.nodes;
          setNodes(filtered);
        }
      }
    } finally {
      setLoading(false);
    }
  }, [filterSsl]);

  const copyText = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      // Ignore clipboard errors
    }
  };

  const regions = useMemo(() => {
    const set = new Set(nodes.map((n) => n.region));
    return ["All", ...Array.from(set)];
  }, [nodes]);

  const filteredNodes = useMemo(() => {
    const q = query.trim().toLowerCase();
    return nodes.filter((n) => {
      if (regionFilter !== "All" && n.region !== regionFilter) return false;
      if (onlineOnly && !n.online) return false;
      if (
        q &&
        !n.name.toLowerCase().includes(q) &&
        !n.host.toLowerCase().includes(q) &&
        !n.region.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [nodes, regionFilter, onlineOnly, query]);

  const selectedNode =
    nodes.find((n) => n.id === selectedNodeId) ?? nodes[0] ?? initialNodes[0];

  const onlineCount = nodes.filter((n) => n.online).length;
  const snippetCode = selectedNode ? buildSnippet(snippetTab, selectedNode) : "";

  if (nodes.length === 0) {
    return (
      <div className="rounded-2xl border border-[#292929] bg-[#151515] p-8 text-center">
        <h2 className="text-lg font-semibold text-white">
          {emptyTitle ?? "No nodes in this category"}
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-sm text-[#9ca3af]">
          {emptyDescription ??
            "No nodes are currently listed here. You can submit one via Pull Request."}
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <Link
            href="/submit"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#FF6B00] px-4 py-2 text-xs font-semibold text-black hover:bg-[#ff7e21]"
          >
            <GitPullRequest className="h-3.5 w-3.5" />
            <span>Submit a Node</span>
          </Link>
          <Link
            href="/ssl"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#292929] bg-[#080808] px-4 py-2 text-xs font-medium text-neutral-200 hover:border-[#FF6B00]/60"
          >
            <span>View SSL Nodes</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Status Strip & Filters */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {regions.map((region) => (
            <button
              key={region}
              type="button"
              onClick={() => setRegionFilter(region)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                regionFilter === region
                  ? "border-[#FF6B00] bg-[#FF6B00]/15 text-[#FF6B00]"
                  : "border-[#292929] bg-[#151515] text-[#9ca3af] hover:text-white"
              }`}
            >
              {region}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setOnlineOnly((v) => !v)}
            className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
              onlineOnly
                ? "border-emerald-500/60 bg-emerald-500/10 text-emerald-400"
                : "border-[#292929] bg-[#151515] text-[#9ca3af] hover:text-white"
            }`}
          >
            Online only ({onlineCount}/{nodes.length})
          </button>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative flex-1 sm:w-56">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#9ca3af]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search Lavalink nodes by host or region"
              placeholder="Search host or region..."
              className="w-full rounded-lg border border-[#292929] bg-[#151515] py-2 pl-9 pr-3 text-xs text-white placeholder:text-[#6b7280] focus:border-[#FF6B00] focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={() => void loadNodes()}
            disabled={loading}
            aria-label="Refresh live Lavalink node status"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#292929] bg-[#151515] px-3 py-2 text-xs font-medium text-neutral-200 transition hover:border-[#FF6B00]/60 disabled:opacity-50"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 text-[#FF6B00] ${
                loading ? "animate-spin" : ""
              }`}
            />
            <span className="hidden sm:inline">
              {loading ? "Probing…" : "Refresh"}
            </span>
          </button>
        </div>
      </div>

      {/* Node Grid */}
      <div className="grid gap-4 md:grid-cols-2">
        {filteredNodes.map((node) => {
          const isSelected = selectedNode?.id === node.id;
          return (
            <article
              key={node.id}
              className={`flex flex-col justify-between rounded-2xl border p-5 transition ${
                node.featured
                  ? "border-[#FF6B00]/50 bg-[#151515]"
                  : isSelected
                  ? "border-[#FF6B00]/40 bg-[#151515]"
                  : "border-[#292929] bg-[#151515] hover:border-[#3a3a3a]"
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-semibold text-white">
                        {node.name}
                      </h3>
                      {node.featured && (
                        <span className="rounded-md bg-[#FF6B00]/15 px-2 py-0.5 text-[11px] font-semibold text-[#FF6B00]">
                          Official
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs text-[#9ca3af]">
                      {node.region} ·{" "}
                      {node.secure
                        ? `SSL (${node.port})`
                        : `Non-SSL (${node.port})`}
                    </p>
                    {node.notes && (
                      <p className="mt-1.5 text-xs text-neutral-400">
                        {node.notes}
                      </p>
                    )}
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    {loading ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#292929] bg-[#080808] px-2.5 py-1 text-[11px] text-[#9ca3af]">
                        Checking
                      </span>
                    ) : node.online ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-400">
                        <Wifi className="h-3 w-3" />
                        <span>
                          Online
                          {node.latencyMs !== null
                            ? ` · ${node.latencyMs}ms`
                            : ""}
                        </span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-red-500/30 bg-red-500/10 px-2.5 py-1 text-[11px] font-medium text-red-400">
                        <WifiOff className="h-3 w-3" />
                        <span>Offline</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Connection Details */}
                <div className="mt-4 grid grid-cols-1 gap-2 rounded-xl border border-[#292929] bg-[#080808] p-3 text-xs sm:grid-cols-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#9ca3af]">Host</span>
                    <button
                      type="button"
                      onClick={() => void copyText(`${node.id}-host`, node.host)}
                      aria-label={`Copy host for ${node.name}`}
                      className="inline-flex items-center gap-1.5 truncate font-mono text-neutral-200 hover:text-[#FF6B00]"
                    >
                      <span className="truncate">{node.host}</span>
                      {copiedKey === `${node.id}-host` ? (
                        <Check className="h-3 w-3 shrink-0 text-emerald-400" />
                      ) : (
                        <Copy className="h-3 w-3 shrink-0 text-[#6b7280]" />
                      )}
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#9ca3af]">Password</span>
                    <button
                      type="button"
                      onClick={() =>
                        void copyText(`${node.id}-pass`, node.password)
                      }
                      aria-label={`Copy password for ${node.name}`}
                      className="inline-flex items-center gap-1.5 truncate font-mono text-neutral-200 hover:text-[#FF6B00]"
                    >
                      <span className="truncate">{node.password}</span>
                      {copiedKey === `${node.id}-pass` ? (
                        <Check className="h-3 w-3 shrink-0 text-emerald-400" />
                      ) : (
                        <Copy className="h-3 w-3 shrink-0 text-[#6b7280]" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Live Stats */}
                <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="rounded-lg border border-[#292929] bg-[#080808] px-2 py-2">
                    <div className="text-[11px] text-[#9ca3af]">Version</div>
                    <div className="mt-0.5 font-mono font-medium text-white">
                      {node.lavalinkVersion ?? node.version}
                    </div>
                  </div>
                  <div className="rounded-lg border border-[#292929] bg-[#080808] px-2 py-2">
                    <div className="text-[11px] text-[#9ca3af]">Players</div>
                    <div className="mt-0.5 font-mono font-medium text-white">
                      {node.players !== null
                        ? `${node.playingPlayers ?? 0} / ${node.players}`
                        : "—"}
                    </div>
                  </div>
                  <div className="rounded-lg border border-[#292929] bg-[#080808] px-2 py-2">
                    <div className="text-[11px] text-[#9ca3af]">Uptime</div>
                    <div className="mt-0.5 font-mono font-medium text-white">
                      {formatUptime(node.uptimeMs)}
                    </div>
                  </div>
                </div>

                {/* Sources */}
                {node.sources.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {node.sources.slice(0, 6).map((src) => (
                      <span
                        key={src}
                        className="rounded-md border border-[#292929] bg-[#080808] px-2 py-0.5 text-[11px] text-[#9ca3af]"
                      >
                        {src}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#292929] pt-3">
                <a
                  href={node.providerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-[#9ca3af] hover:text-white"
                >
                  <span>Provider</span>
                  <ExternalLink className="h-3 w-3" />
                </a>

                <button
                  type="button"
                  onClick={() => setSelectedNodeId(node.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                    isSelected
                      ? "bg-[#FF6B00] text-black"
                      : "border border-[#292929] bg-[#080808] text-neutral-200 hover:border-[#FF6B00]/60"
                  }`}
                >
                  <Code2 className="h-3.5 w-3.5" />
                  <span>
                    {isSelected ? "Selected in Snippet" : "Use in Snippet"}
                  </span>
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {filteredNodes.length === 0 && (
        <div className="mt-6 rounded-2xl border border-[#292929] bg-[#151515] p-8 text-center text-sm text-[#9ca3af]">
          No nodes match your filter.
        </div>
      )}

      {/* Code Snippets */}
      {selectedNode && (
        <section className="mt-8 rounded-2xl border border-[#292929] bg-[#151515] p-5 sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-base font-semibold text-white">
                Quick Connect — {selectedNode.name}
              </h2>
              <p className="text-xs text-[#9ca3af]">
                Copy-paste configuration for Lavalink v4 clients.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ["shoukaku", "Shoukaku"],
                  ["poru", "Poru"],
                  ["wavelink", "Wavelink"],
                  ["json", "JSON"],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSnippetTab(key)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                    snippetTab === key
                      ? "border-[#FF6B00] bg-[#FF6B00]/15 text-[#FF6B00]"
                      : "border-[#292929] bg-[#080808] text-[#9ca3af] hover:text-white"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="relative mt-4 rounded-xl border border-[#292929] bg-[#080808] p-4">
            <button
              type="button"
              onClick={() => void copyText("snippet", snippetCode)}
              aria-label="Copy configuration snippet"
              className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-lg border border-[#292929] bg-[#151515] px-2.5 py-1 text-xs text-neutral-200 hover:border-[#FF6B00]/60"
            >
              {copiedKey === "snippet" ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
            <pre className="overflow-x-auto pr-20 font-mono text-xs leading-relaxed text-neutral-200">
              <code>{snippetCode}</code>
            </pre>
          </div>
        </section>
      )}
    </div>
  );
}
