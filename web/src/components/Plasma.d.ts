import type { ReactElement } from "react";

export type PlasmaProps = {
  color?: string;
  speed?: number;
  direction?: "forward" | "reverse" | "pingpong";
  scale?: number;
  opacity?: number;
  mouseInteractive?: boolean;
  iterations?: number;
  renderScale?: number;
  targetFps?: number;
  maxDpr?: number;
};

export default function Plasma(props: PlasmaProps): ReactElement;
