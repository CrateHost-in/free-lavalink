export interface FaqItem {
  question: string;
  answer: string;
}

export const FREE_LAVALINK_FAQS: FaqItem[] = [
  {
    question: "What is a free Lavalink v4 server and how does it work for Discord music bots?",
    answer:
      "A Lavalink v4 server is a standalone Java audio-sending node that offloads voice streaming, decoding, and track resolution from your Discord bot. By connecting your bot to a public node listed here, you can stream audio without running Lavalink on your own VPS.",
  },
  {
    question: "How do I configure Shoukaku, Poru, or Wavelink with a free Lavalink v4 node?",
    answer:
      "Select any online node above and click 'Use in Snippet' to auto-fill its host, port (443 for SSL), password, and secure flag into ready-to-paste configs for Shoukaku / Kazagumo, Poru / Erela.js, Wavelink (Python), or raw JSON.",
  },
  {
    question: "Are public Lavalink nodes rate-limited or safe for production bots?",
    answer:
      "Public nodes are shared across hundreds of bots, so they are best suited for testing, hobby servers, and small bots. Because resources are shared, heavy traffic can trigger source rate limits.",
  },
  {
    question: "Why is YouTube playback failing (429 or OAuth errors) on public nodes?",
    answer:
      "YouTube aggressively rate-limits shared data-center IPs with HTTP 429 or sign-in challenges. Switching to another online node, using alternative sources like JioSaavn or SoundCloud, or configuring OAuth/PO-token on your own node usually resolves it.",
  },
  {
    question: "How do I add my own public Lavalink v4 node to this directory?",
    answer:
      "Fork the CrateHost-in/free-lavalink repository on GitHub, add a Markdown file under nodes/your-node.md with YAML frontmatter, and open a Pull Request. Our automated workflow validates the schema and probes /v4/info before merge.",
  },
  {
    question: "When should I upgrade from a free node to dedicated Lavalink hosting?",
    answer:
      "If your Discord bot serves active communities, needs custom plugins (SponsorBlock, LavaSrc), guaranteed uptime, or clean unshared IPs without 429 blocks, upgrading to dedicated CrateHost Managed Lavalink is recommended.",
  },
];
