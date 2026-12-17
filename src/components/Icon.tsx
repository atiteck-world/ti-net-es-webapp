import {
  BrickWall,
  ClipboardCheck,
  Droplets,
  Hammer,
  PaintRoller,
  Plug,
  ShieldCheck,
  Snowflake,
  Wrench,
  Zap,
  type LucideProps,
} from "lucide-react";
import type { IconName } from "@/data/services";

const map = {
  zap: Zap,
  shield: ShieldCheck,
  snowflake: Snowflake,
  droplets: Droplets,
  brick: BrickWall,
  hammer: Hammer,
  paint: PaintRoller,
  wrench: Wrench,
  plug: Plug,
  clipboard: ClipboardCheck,
} satisfies Record<IconName, unknown>;

export function CategoryIcon({ name, ...props }: { name: IconName } & LucideProps) {
  const Cmp = map[name];
  return <Cmp aria-hidden {...props} />;
}
