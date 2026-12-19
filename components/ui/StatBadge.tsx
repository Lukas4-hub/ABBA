import type { LucideIcon } from "lucide-react";

export default function StatBadge({
  icon: Icon,
  label,
}: {
  icon: LucideIcon;
  label: string;
}) {
  return (
    <div className="flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 backdrop-blur-sm">
      <Icon className="h-4 w-4 shrink-0 text-sand-300" aria-hidden="true" />
      <span className="text-xs font-medium text-graphite-100">{label}</span>
    </div>
  );
}
