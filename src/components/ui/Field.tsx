import { cn } from "@/lib/cn";

/** Label + control + error, wired for aria-invalid / aria-describedby. */
export function Field({
  id,
  label,
  required,
  error,
  hint,
  className,
  optionalLabel = " (optional)",
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  className?: string;
  optionalLabel?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="text-sm font-medium">
        {label}
        {required ? (
          <span className="text-current/60" aria-hidden>
            {" "}*
          </span>
        ) : (
          <span className="font-normal opacity-60">{optionalLabel}</span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="text-xs opacity-65">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-err`} className="field-error text-sm" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export const describedBy = (id: string, error?: string, hint?: string) =>
  error ? `${id}-err` : hint ? `${id}-hint` : undefined;

/** Hidden honeypot. Bots fill it; humans never see it. */
export function Honeypot({ label = "Leave this empty", value, onChange }: { label?: string; value: string; onChange: (v: string) => void }) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        {label}
        <input tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} name="website" />
      </label>
    </div>
  );
}
