import NodesDashboard from "@/components/NodesDashboard";
import { loadNodeSeeds } from "@/lib/nodes";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const seeds = loadNodeSeeds();
  return <NodesDashboard initialSeeds={seeds} />;
}
