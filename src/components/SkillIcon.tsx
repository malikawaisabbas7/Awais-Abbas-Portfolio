import {
  Bluetooth,
  Boxes,
  CheckSquare,
  Code2,
  Cpu,
  Database,
  FileCode2,
  Flame,
  GitBranch,
  HardDrive,
  Layers,
  ListChecks,
  Music,
  Palette,
  PenTool,
  Rocket,
  Smartphone,
  Sparkles,
  TestTube2,
  Waypoints,
  Webhook,
  Workflow,
  Zap,
} from "lucide-react";
import {
  SiKotlin,
  SiJetpackcompose,
  SiFigma,
  SiFirebase,
  SiGradle,
  SiGithub,
} from "react-icons/si";
import type { SkillDetail } from "@/data/skillsDetail";

export default function SkillIcon({
  iconKey,
  size = 18,
  className = "",
}: {
  iconKey: SkillDetail["iconKey"];
  size?: number;
  className?: string;
}) {
  switch (iconKey) {
    case "kotlin":
      return <SiKotlin size={size} className={className} />;
    case "compose":
      return <SiJetpackcompose size={size} className={className} />;
    case "figma":
      return <SiFigma size={size} className={className} />;
    case "firebase":
      return <SiFirebase size={size} className={className} />;
    case "gradle":
      return <SiGradle size={size} className={className} />;
    case "git":
      return <SiGithub size={size} className={className} />;
    case "xml":
      return <FileCode2 size={size} className={className} />;
    case "material":
      return <Palette size={size} className={className} />;
    case "canvas":
      return <PenTool size={size} className={className} />;
    case "viewbinding":
      return <Smartphone size={size} className={className} />;
    case "list":
      return <ListChecks size={size} className={className} />;
    case "layers":
      return <Layers size={size} className={className} />;
    case "hilt":
      return <Boxes size={size} className={className} />;
    case "koin":
      return <Cpu size={size} className={className} />;
    case "database":
      return <Database size={size} className={className} />;
    case "datastore":
      return <HardDrive size={size} className={className} />;
    case "flow":
      return <Workflow size={size} className={className} />;
    case "coroutines":
      return <Zap size={size} className={className} />;
    case "repo":
      return <Waypoints size={size} className={className} />;
    case "bluetooth":
      return <Bluetooth size={size} className={className} />;
    case "music":
      return <Music size={size} className={className} />;
    case "api":
      return <Webhook size={size} className={className} />;
    case "test":
      return <TestTube2 size={size} className={className} />;
    case "ui-test":
      return <CheckSquare size={size} className={className} />;
    default:
      return <Code2 size={size} className={className} />;
  }
}

export function getCategoryAccent(category: SkillDetail["category"]): string {
  switch (category) {
    case "Designing":
    case "UI Building":
      return "border-secondary/40 bg-secondary/15 text-secondary";
    case "Testing":
      return "border-emerald-400/40 bg-emerald-400/15 text-emerald-300";
    case "Deploying":
      return "border-amber-400/40 bg-amber-400/15 text-amber-300";
    case "Hardware & Media":
    case "Networking & Cloud":
      return "border-sky-400/40 bg-sky-400/15 text-sky-300";
    default:
      return "border-primary/40 bg-primary/15 text-[#c4b5fd]";
  }
}

export const UnusedIconsCheck = { Flame, GitBranch, Rocket, Sparkles };
