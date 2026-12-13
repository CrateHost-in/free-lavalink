"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Check,
  Code2,
  Copy,
  ExternalLink,
  GitPullRequest,
  Music,
  RefreshCw,
  Search,
  Server,
  Wifi,
  WifiOff,
} from "lucide-react";
import type { NodeSeed, PublicLavalinkNode } from "@/lib/nodes";

type SnippetTab = "shoukaku" | "poru" | "wavelink" | "json";

const REPO_URL = "https://github.com/VexaNode-Dev/free-lavalink";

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

export default function NodesDashboard({
  initialSeeds,
}: {
  initialSeeds: NodeSeed[];
}) {
  const [nodes, setNodes] = useState<PublicLavalinkNode[]>(() =>
    initialSeeds.map((s) => ({
      ...s,
      online: false,
      latencyMs: null,
      lavalinkVersion: null,
      lavaplayer: null,
      sources: [],
      players: null,
      playingPlayers: null,
      uptimeMs: null,
    }))
  );
  const [loading, setLoading] = useState(true);
  const [checkedAt, setCheckedAt] = useState<string | null>(null);
  const [regionFilter, setRegionFilter] = useState<string>("All");
  const [onlineOnly, setOnlineOnly] = useState(false);
  const [query, setQuery] = useState("");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [snippetTab, setSnippetTab] = useState<SnippetTab>("shoukaku");
  const [selectedNodeId, setSelectedNodeId] = useState<string>(
    initialSeeds[0]?.id ?? ""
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
          setNodes(data.nodes);
          setCheckedAt(data.checkedAt || null);
        }
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadNodes();
  }, [loadNodes]);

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
    nodes.find((n) => n.id === selectedNodeId) ?? nodes[0] ?? initialSeeds[0];

  const onlineCount = nodes.filter((n) => n.online).length;
  const snippetCode = selectedNode ? buildSnippet(snippetTab, selectedNode) : "";

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#292929] bg-[#080808]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="CrateHost"
              className="h-8 w-8 rounded-lg border border-[#292929] bg-[#151515] p-1"
            />
            <div className="flex items-center gap-2">
              <span className="text-base font-semibold tracking-tight text-white">
                Free Lavalink
              </span>
              <span className="hidden rounded-md border border-[#292929] bg-[#151515] px-2 py-0.5 text-xs font-medium text-[#9ca3af] sm:inline-block">
                by CrateHost
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={`${REPO_URL}/compare`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#292929] bg-[#151515] px-3 py-1.5 text-xs font-medium text-neutral-200 transition hover:border-[#FF6B00]/60 hover:text-white"
            >
              <GitPullRequest className="h-3.5 w-3.5 text-[#FF6B00]" />
              <span>Add Node (PR)</span>
            </a>
            <a
              href="https://cratehost.in/lavalink"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#FF6B00] px-3 py-1.5 text-xs font-semibold text-black transition hover:bg-[#ff7e21]"
            >
              <span>Managed Lavalink</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6">
        {/* Hero */}
        <section className="mb-8 flex flex-col gap-4 border-b border-[#292929] pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#292929] bg-[#151515] px-3 py-1 text-xs text-neutral-300">
              <Music className="h-3.5 w-3.5 text-[#FF6B00]" />
              <span>Open-Source Lavalink v4 Directory</span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Public Free Lavalink Nodes
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#9ca3af] sm:text-base">
              Live-checked community Lavalink v4 nodes for Discord music bots.
              Click any node to copy credentials or load it into the code
              snippets below.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-xl border border-[#292929] bg-[#151515] px-4 py-2.5 text-xs">
              <span className="text-[#9ca3af]">Online: </span>
              <span className="font-semibold text-white">
                {loading ? "Checking…" : `${onlineCount} / ${nodes.length}`}
              </span>
            </div>
            <button
              type="button"
              onClick={() => void loadNodes()}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl border border-[#292929] bg-[#151515] px-4 py-2.5 text-xs font-medium text-neutral-200 transition hover:border-[#FF6B00]/60 hover:text-white disabled:opacity-50"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 text-[#FF6B00] ${
                  loading ? "animate-spin" : ""
                }`}
              />
              <span>{loading ? "Probing…" : "Refresh"}</span>
            </button>
          </div>
        </section>

        {/* Filters */}
        <section className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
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
              Online only
            </button>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#9ca3af]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search host or region..."
              className="w-full rounded-lg border border-[#292929] bg-[#151515] py-2 pl-9 pr-3 text-xs text-white placeholder:text-[#6b7280] focus:border-[#FF6B00] focus:outline-none"
            />
          </div>
        </section>

        {/* Node Grid */}
        <section className="grid gap-4 md:grid-cols-2">
          {filteredNodes.map((node) => {
            const isSelected = selectedNode?.id === node.id;
            return (
              <div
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
                  {/* Card Header */}
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-base font-semibold text-white">
                          {node.name}
                        </h2>
                        {node.featured && (
                          <span className="rounded-md bg-[#FF6B00]/15 px-2 py-0.5 text-[11px] font-semibold text-[#FF6B00]">
                            Official
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-xs text-[#9ca3af]">
                        {node.region} · {node.secure ? "SSL (443)" : `Port ${node.port}`}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      {loading ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#292929] bg-[#080808] px-2.5 py-1 text-[11px] text-[#9ca3af]">
                          Checking
                        </span>
                      ) : node.online ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-400">
                          <Wifi className="h-3 w-3" />
                          <span>
                            Online
                            {node.latencyMs !== null ? ` · ${node.latencyMs}ms` : ""}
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
                        className="inline-flex items-center gap-1.5 truncate font-mono text-neutral-200 hover:text-[#FF6B00]"
                        title="Copy host"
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
                        className="inline-flex items-center gap-1.5 truncate font-mono text-neutral-200 hover:text-[#FF6B00]"
                        title="Copy password"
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

                {/* Card Footer */}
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
                    <span>{isSelected ? "Selected in Snippet" : "Use in Snippet"}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </section>

        {filteredNodes.length === 0 && (
          <div className="mt-6 rounded-2xl border border-[#292929] bg-[#151515] p-8 text-center text-sm text-[#9ca3af]">
            No nodes match your filter.
          </div>
        )}

        {/* Code Snippets */}
        {selectedNode && (
          <section className="mt-10 rounded-2xl border border-[#292929] bg-[#151515] p-5 sm:p-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-lg font-semibold text-white">
                  Quick Connect — {selectedNode.name}
                </h2>
                <p className="text-xs text-[#9ca3af]">
                  Ready-to-paste configuration for popular Lavalink v4 clients.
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

        {/* Open-Source PR CTA */}
        <section className="mt-10 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-[#292929] bg-[#151515] p-6">
            <div className="flex items-center gap-2 text-sm font-semibold text-white">
              <GitPullRequest className="h-4 w-4 text-[#FF6B00]" />
              <span>Host a Free Node? Submit via PR</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#9ca3af]">
              Add a <code className="text-neutral-200">nodes/your-node.md</code>{" "}
              file in our GitHub repository. Our workflow validates your host
              and probes <code className="text-neutral-200">/v4/info</code>{" "}
              automatically.
            </p>
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF6B00] hover:underline"
            >
              <span>Open GitHub Repository</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="rounded-2xl border border-[#292929] bg-[#151515] p-6">
            <div className="flex items-center gap-2 text-sm font-semibold text-white">
              <Server className="h-4 w-4 text-[#FF6B00]" />
              <span>Need Dedicated Audio Performance?</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#9ca3af]">
              Public nodes are shared and rate-limited. Get isolated, dedicated
              Lavalink v4 hosting with custom plugins and priority support on
              CrateHost.
            </p>
            <a
              href="https://cratehost.in/lavalink"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF6B00] hover:underline"
            >
              <span>Explore CrateHost Lavalink</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#292929] py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 text-xs text-[#9ca3af] sm:flex-row sm:px-6">
          <span>
            Open-source under MIT · Maintained by{" "}
            <a
              href="https://cratehost.in"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-200 hover:text-[#FF6B00]"
            >
              CrateHost
            </a>
          </span>
          {checkedAt && (
            <span>Last probed: {new Date(checkedAt).toUTCString()}</span>
          )}
        </div>
      </footer>
    </div>
  );
}
