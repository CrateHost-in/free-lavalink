import Link from "next/link";
import { ArrowRight, BookOpen, Code2, HelpCircle, Lock, LockOpen } from "lucide-react";
import DocsShell from "@/components/DocsShell";
import NodeListView from "@/components/NodeListView";
import { probeAllNodes } from "@/lib/probe";
import { FREE_LAVALINK_FAQS } from "@/lib/faqs";

export const revalidate = 60;

export default async function HomePage() {
  const { nodes, checkedAt } = await probeAllNodes();
  const sslCount = nodes.filter((n) => n.secure).length;
  const nonSslCount = nodes.filter((n) => !n.secure).length;
  const onlineCount = nodes.filter((n) => n.online).length;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://cratehost.in/#organization",
        name: "CrateHost",
        url: "https://cratehost.in",
        logo: "https://free-lavalink.cratehost.in/logo.png",
      },
      {
        "@type": "WebSite",
        "@id": "https://free-lavalink.cratehost.in/#website",
        url: "https://free-lavalink.cratehost.in",
        name: "CrateHost Free Lavalink v4 Directory",
        publisher: { "@id": "https://cratehost.in/#organization" },
      },
      {
        "@type": "WebApplication",
        name: "Free Lavalink v4 Nodes — Live Status & Directory",
        url: "https://free-lavalink.cratehost.in",
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Cross-platform",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        publisher: { "@id": "https://cratehost.in/#organization" },
      },
      {
        "@type": "ItemList",
        name: "Public Free Lavalink v4 Nodes",
        numberOfItems: nodes.length,
        itemListElement: nodes.map((node, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: node.name,
          url: node.providerUrl,
          description: `${node.region} Lavalink ${node.version} node at ${node.host}:${node.port}`,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: FREE_LAVALINK_FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <DocsShell checkedAt={checkedAt}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Landing Header */}
      <section className="mb-8 border-b border-[#292929] pb-8">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#292929] bg-[#151515] px-3 py-1 text-xs text-neutral-300">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span>
            {onlineCount} / {nodes.length} Nodes Online
          </span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Free Public Lavalink v4 Nodes
        </h1>
        <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#9ca3af] sm:text-base">
          Community-maintained, open-source directory of free Lavalink v4 audio
          nodes for Discord music bots. Browse SSL and Non-SSL nodes, test live
          latency, or pull node data from the REST API.
        </p>

        {/* Quick Docs Navigation Cards */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <Link
            href="/ssl"
            className="group flex items-center justify-between rounded-xl border border-[#292929] bg-[#151515] p-4 transition hover:border-[#FF6B00]/60"
          >
            <div className="flex items-center gap-3">
              <Lock className="h-4 w-4 text-[#FF6B00]" />
              <div>
                <div className="text-sm font-semibold text-white">SSL Nodes</div>
                <div className="text-xs text-[#9ca3af]">
                  {sslCount} encrypted (port 443)
                </div>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 text-[#6b7280] transition group-hover:text-[#FF6B00]" />
          </Link>

          <Link
            href="/non-ssl"
            className="group flex items-center justify-between rounded-xl border border-[#292929] bg-[#151515] p-4 transition hover:border-[#FF6B00]/60"
          >
            <div className="flex items-center gap-3">
              <LockOpen className="h-4 w-4 text-[#FF6B00]" />
              <div>
                <div className="text-sm font-semibold text-white">
                  Non-SSL Nodes
                </div>
                <div className="text-xs text-[#9ca3af]">
                  {nonSslCount} HTTP/WS nodes
                </div>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 text-[#6b7280] transition group-hover:text-[#FF6B00]" />
          </Link>

          <Link
            href="/rest-api"
            className="group flex items-center justify-between rounded-xl border border-[#292929] bg-[#151515] p-4 transition hover:border-[#FF6B00]/60"
          >
            <div className="flex items-center gap-3">
              <Code2 className="h-4 w-4 text-[#FF6B00]" />
              <div>
                <div className="text-sm font-semibold text-white">REST API</div>
                <div className="text-xs text-[#9ca3af]">
                  Live JSON /api/nodes
                </div>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 text-[#6b7280] transition group-hover:text-[#FF6B00]" />
          </Link>

          <Link
            href="/faq"
            className="group flex items-center justify-between rounded-xl border border-[#292929] bg-[#151515] p-4 transition hover:border-[#FF6B00]/60"
          >
            <div className="flex items-center gap-3">
              <HelpCircle className="h-4 w-4 text-[#FF6B00]" />
              <div>
                <div className="text-sm font-semibold text-white">FAQ</div>
                <div className="text-xs text-[#9ca3af]">
                  429 fixes &amp; setup help
                </div>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 text-[#6b7280] transition group-hover:text-[#FF6B00]" />
          </Link>

          <Link
            href="/submit"
            className="group flex items-center justify-between rounded-xl border border-[#292929] bg-[#151515] p-4 transition hover:border-[#FF6B00]/60"
          >
            <div className="flex items-center gap-3">
              <BookOpen className="h-4 w-4 text-[#FF6B00]" />
              <div>
                <div className="text-sm font-semibold text-white">
                  Submit a Node
                </div>
                <div className="text-xs text-[#9ca3af]">
                  Add .md via GitHub PR
                </div>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 text-[#6b7280] transition group-hover:text-[#FF6B00]" />
          </Link>
        </div>
      </section>

      {/* Live Node Directory */}
      <section aria-labelledby="all-nodes-heading">
        <h2
          id="all-nodes-heading"
          className="mb-4 text-lg font-semibold text-white"
        >
          All Public Nodes
        </h2>
        <NodeListView initialNodes={nodes} />
      </section>
    </DocsShell>
  );
}
