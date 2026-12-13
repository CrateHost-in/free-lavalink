import NodesDashboard from "@/components/NodesDashboard";
import { probeAllNodes } from "@/lib/probe";
import { FREE_LAVALINK_FAQS } from "@/lib/faqs";

export const revalidate = 60;

export default async function HomePage() {
  const { nodes, checkedAt } = await probeAllNodes();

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
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <NodesDashboard initialNodes={nodes} initialCheckedAt={checkedAt} />
    </>
  );
}
