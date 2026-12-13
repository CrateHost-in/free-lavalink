"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Code2,
  ExternalLink,
  GitPullRequest,
  HelpCircle,
  Home,
  Lock,
  LockOpen,
  Menu,
  X,
} from "lucide-react";

const REPO_URL = "https://github.com/CrateHost-in/free-lavalink";

interface NavGroup {
  label: string;
  items: {
    href: string;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    label: "Directory",
    items: [
      { href: "/", label: "Overview", icon: Home },
      { href: "/ssl", label: "SSL Nodes", icon: Lock },
      { href: "/non-ssl", label: "Non-SSL Nodes", icon: LockOpen },
    ],
  },
  {
    label: "Documentation",
    items: [
      { href: "/rest-api", label: "REST API", icon: Code2 },
      { href: "/faq", label: "FAQ", icon: HelpCircle },
      { href: "/submit", label: "Submit a Node", icon: BookOpen },
    ],
  },
];

export default function DocsShell({
  children,
  checkedAt,
}: {
  children: React.ReactNode;
  checkedAt?: string | null;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const renderNav = (onNavigate?: () => void) => (
    <nav aria-label="Documentation navigation" className="space-y-6">
      {NAV_GROUPS.map((group) => (
        <div key={group.label}>
          <div className="mb-2 px-2.5 text-[11px] font-semibold uppercase tracking-wider text-[#6b7280]">
            {group.label}
          </div>
          <ul className="space-y-1">
            {group.items.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium transition ${
                      active
                        ? "bg-[#FF6B00]/12 text-[#FF6B00] border border-[#FF6B00]/30"
                        : "text-[#9ca3af] border border-transparent hover:bg-[#151515] hover:text-white"
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        active ? "text-[#FF6B00]" : "text-[#6b7280]"
                      }`}
                    />
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}

      <div className="border-t border-[#292929] pt-4">
        <div className="mb-2 px-2.5 text-[11px] font-semibold uppercase tracking-wider text-[#6b7280]">
          CrateHost
        </div>
        <ul className="space-y-1 text-xs">
          <li>
            <a
              href="https://cratehost.in/lavalink"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-lg px-2.5 py-2 text-[#9ca3af] hover:bg-[#151515] hover:text-white"
            >
              <span>Managed Lavalink</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </li>
          <li>
            <a
              href="https://cratehost.in/bot-hosting"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-lg px-2.5 py-2 text-[#9ca3af] hover:bg-[#151515] hover:text-white"
            >
              <span>Discord Bot Hosting</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#080808] text-[#f5f5f5]">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-40 border-b border-[#292929] bg-[#080808]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="inline-flex items-center justify-center rounded-lg border border-[#292929] bg-[#151515] p-1.5 text-neutral-200 lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>

            <Link href="/" className="flex items-center gap-2.5">
              <img
                src="/logo.png"
                alt="CrateHost"
                className="h-8 w-8 rounded-lg border border-[#292929] bg-[#151515] p-1"
              />
              <span className="text-base font-semibold tracking-tight text-white">
                Free Lavalink
              </span>
            </Link>
            <span className="hidden rounded-md border border-[#292929] bg-[#151515] px-2 py-0.5 text-[11px] font-medium text-[#9ca3af] sm:inline-block">
              v4 Docs &amp; Nodes
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={`${REPO_URL}/compare`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#292929] bg-[#151515] px-3 py-1.5 text-xs font-medium text-neutral-200 transition hover:border-[#FF6B00]/60 hover:text-white"
            >
              <GitPullRequest className="h-3.5 w-3.5 text-[#FF6B00]" />
              <span className="hidden sm:inline">Add Node (PR)</span>
              <span className="sm:hidden">PR</span>
            </a>
            <a
              href="https://cratehost.in/lavalink"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#FF6B00] px-3 py-1.5 text-xs font-semibold text-black transition hover:bg-[#ff7e21]"
            >
              <span>Managed</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-[#292929] bg-[#080808] px-4 py-4 lg:hidden">
            {renderNav(() => setMobileOpen(false))}
          </div>
        )}
      </header>

      {/* Docs Body: Sidebar + Main Content */}
      <div className="mx-auto flex w-full max-w-7xl flex-1 gap-8 px-4 py-8 sm:px-6">
        <aside className="hidden w-56 shrink-0 lg:block">
          <div className="sticky top-20">{renderNav()}</div>
        </aside>

        <main className="min-w-0 flex-1">{children}</main>
      </div>

      {/* Footer */}
      <footer className="border-t border-[#292929] py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 text-xs text-[#9ca3af] sm:flex-row sm:px-6">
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
          <div className="flex items-center gap-4">
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              GitHub
            </a>
            <Link href="/rest-api" className="hover:text-white">
              REST API
            </Link>
            {checkedAt && (
              <span>Last probed: {new Date(checkedAt).toUTCString()}</span>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}
