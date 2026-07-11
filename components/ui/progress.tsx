import { cn } from "@/lib/utils";

export function Progress({ value, className }: { value: number; className?: string }) {
  return (
    <div className={cn("h-3 w-full rounded-full bg-slate-200 dark:bg-slate-700", className)}>
      <div className="h-3 rounded-full bg-blue-500 transition-all" style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  );
}
