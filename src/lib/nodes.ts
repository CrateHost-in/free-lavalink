import nodesData from "./nodes-data.json";

export interface NodeSeed {
  id: string;
  name: string;
  featured: boolean;
  region: string;
  host: string;
  port: number;
  password: string;
  secure: boolean;
  version: string;
  providerUrl: string;
  maintainer: string;
  notes?: string;
}

export interface PublicLavalinkNode extends NodeSeed {
  online: boolean;
  latencyMs: number | null;
  lavalinkVersion: string | null;
  lavaplayer: string | null;
  sources: string[];
  players: number | null;
  playingPlayers: number | null;
  uptimeMs: number | null;
}

export function loadNodeSeeds(): NodeSeed[] {
  return nodesData as NodeSeed[];
}
