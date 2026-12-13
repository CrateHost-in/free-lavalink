# Free Lavalink — Open-Source Public Node Directory

Live status dashboard & community-curated directory of **free public Lavalink v4 nodes** for Discord music bots — maintained by **[CrateHost](https://cratehost.in)**.

- **Live Status & Snippets:** [free-lavalink.cratehost.in](https://free-lavalink.cratehost.in)
- **CrateHost Managed Lavalink:** [cratehost.in/lavalink](https://cratehost.in/lavalink)

---

## How to Add Your Node (Pull Request)

1. Fork this repository.
2. Create a new file in `nodes/<your-node-id>.md` using this format:

```markdown
---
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

Short note about your node (optional).
```

3. Open a Pull Request. Our GitHub Action automatically validates the `.md` frontmatter, checks for unsafe/private hosts, and probes `/v4/info` to confirm the node is online.
4. Once merged, your node appears automatically on the live status website.

---

## Rules for Public Nodes

- Must be **publicly accessible** (no private/paid credentials).
- Must not point to private/internal IP ranges (`127.0.0.1`, `10.x`, `192.168.x`, etc.).
- Must respond on `/v4/info` with a valid Lavalink v4 / Nodelink response.
- Keep nodes online and stable; dead nodes (>7 days offline) may be removed.

---

## Self-Hosting / Local Development

Zero-VPS ready — deploy directly to **Vercel** or **Cloudflare Pages**, or run locally:

```bash
bun install
bun run dev
```
