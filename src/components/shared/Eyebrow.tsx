import { cn } from "@/lib/cn";

/** Small mono label with a short rule: "—— PROPERTY FILMS · UAE". */
export default function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("t-label flex items-center gap-3", className)}>
      <span className="h-px w-8 bg-current opacity-50" aria-hidden />
      {children}
    </p>
  );
}
