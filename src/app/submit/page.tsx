import type { Metadata } from "next";
import { ExternalLink, GitPullRequest } from "lucide-react";
import DocsShell from "@/components/DocsShell";

export const metadata: Metadata = {
  title: "Submit a Node (PR Guide) | CrateHost Free Lavalink",
  description:
    "How to add your free public Lavalink v4 node to the CrateHost open-source directory via a Markdown Pull Request.",
  alternates: { canonical: "/submit" },
};

const TEMPLATE_MD = `---
id: my-node-id
name: My Public Node
region: Europe
host: lavalink.example.com
port: 443
password: your-public-password
secure: true
version: v4
providerUrl: https://example.com
maintainer: "@yourhandle"
---

Short description or rate-limit note (optional).`;

export default function SubmitNodePage() {
  return (
    <DocsShell>
      <div className="mb-8 border-b border-[#292929] pb-6">
        <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#FF6B00]">
          Open-Source Contribution
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Submit a Public Lavalink Node
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#9ca3af]">
          Anyone hosting a public Lavalink v4 node can list it here by opening a
          Pull Request with a single Markdown file under{" "}
          <code className="text-neutral-200">nodes/</code>.
        </p>
      </div>

      <div className="space-y-6">
        <section className="rounded-2xl border border-[#292929] bg-[#151515] p-6">
          <h2 className="text-base font-semibold text-white">
            1. Create <code className="text-[#FF6B00]">nodes/&lt;your-id&gt;.md</code>
          </h2>
          <pre className="mt-3 overflow-x-auto rounded-xl border border-[#292929] bg-[#080808] p-4 font-mono text-xs leading-relaxed text-neutral-200">
            <code>{TEMPLATE_MD}</code>
          </pre>
        </section>

        <section className="rounded-2xl border border-[#292929] bg-[#151515] p-6">
          <h2 className="text-base font-semibold text-white">
            2. Automated Validation &amp; Rules
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-[#9ca3af]">
            <li>
              All required frontmatter keys must be present (
              <code className="text-neutral-200">id</code>,{" "}
              <code className="text-neutral-200">name</code>,{" "}
              <code className="text-neutral-200">region</code>,{" "}
              <code className="text-neutral-200">host</code>,{" "}
              <code className="text-neutral-200">port</code>,{" "}
              <code className="text-neutral-200">password</code>,{" "}
              <code className="text-neutral-200">secure</code>,{" "}
              <code className="text-neutral-200">version</code>,{" "}
              <code className="text-neutral-200">providerUrl</code>).
            </li>
            <li>
              Private/local IPs (such as <code className="text-neutral-200">127.0.0.1</code>,{" "}
              <code className="text-neutral-200">10.x</code>,{" "}
              <code className="text-neutral-200">192.168.x</code>) are rejected.
            </li>
            <li>
              Our GitHub Action probes <code className="text-neutral-200">/v4/info</code>{" "}
              on PR creation. Once merged to <code className="text-neutral-200">main</code>,
              the live site auto-deploys within ~1 minute.
            </li>
          </ul>

          <a
            href="https://github.com/CrateHost-in/free-lavalink/compare"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#FF6B00] px-4 py-2 text-xs font-semibold text-black hover:bg-[#ff7e21]"
          >
            <GitPullRequest className="h-3.5 w-3.5" />
            <span>Open Pull Request on GitHub</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </section>
      </div>
    </DocsShell>
  );
}
