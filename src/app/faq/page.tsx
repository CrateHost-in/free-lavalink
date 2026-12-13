import type { Metadata } from "next";
import Link from "next/link";
import DocsShell from "@/components/DocsShell";
import { FREE_LAVALINK_FAQS } from "@/lib/faqs";

export const metadata: Metadata = {
  title: "FAQ & Troubleshooting | CrateHost Free Lavalink",
  description:
    "Answers to common questions about free Lavalink v4 nodes, YouTube 429/OAuth errors, Shoukaku, Poru, Wavelink, and submitting nodes.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FREE_LAVALINK_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <DocsShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="mb-8 border-b border-[#292929] pb-6">
        <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#FF6B00]">
          Help &amp; Guides
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Frequently Asked Questions
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#9ca3af]">
          Everything you need to know about connecting Discord music bots to
          public Lavalink v4 nodes.
        </p>
      </div>

      <div className="space-y-4">
        {FREE_LAVALINK_FAQS.map((item) => (
          <article
            key={item.question}
            className="rounded-2xl border border-[#292929] bg-[#151515] p-6"
          >
            <h2 className="text-base font-semibold text-white">
              {item.question}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#9ca3af]">
              {item.answer}
            </p>
          </article>
        ))}
      </div>

      <section className="mt-8 rounded-2xl border border-[#292929] bg-[#151515] p-6">
        <h2 className="text-base font-semibold text-white">
          Further Reading on CrateHost
        </h2>
        <ul className="mt-3 space-y-2 text-sm text-[#9ca3af]">
          <li>
            <a
              href="https://cratehost.in/blog/how-to-setup-lavalink-v4-server"
              className="text-neutral-200 underline decoration-[#292929] hover:text-[#FF6B00]"
            >
              How to Set Up a Lavalink v4 Server (Complete Guide)
            </a>
          </li>
          <li>
            <a
              href="https://cratehost.in/blog/fix-lavalink-youtube-not-working-429-oauth"
              className="text-neutral-200 underline decoration-[#292929] hover:text-[#FF6B00]"
            >
              Fix Lavalink YouTube Not Working (429 &amp; OAuth Errors)
            </a>
          </li>
          <li>
            <Link
              href="/submit"
              className="text-neutral-200 underline decoration-[#292929] hover:text-[#FF6B00]"
            >
              How to Submit Your Public Node via GitHub PR
            </Link>
          </li>
        </ul>
      </section>
    </DocsShell>
  );
}
