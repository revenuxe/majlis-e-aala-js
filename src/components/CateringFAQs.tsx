import { ChevronDown } from "lucide-react";

export function CateringFAQs({ items }: { items: readonly (readonly [string, string])[] }) {
  return (
    <div className="mt-6 divide-y divide-border overflow-hidden rounded-[20px] border border-border bg-card shadow-card">
      {items.map(([question, answer]) => (
        <details key={question} className="group">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left text-[15px] font-semibold [&::-webkit-details-marker]:hidden">
            <span>{question}</span>
            <ChevronDown
              size={18}
              className="shrink-0 text-gold transition-transform group-open:rotate-180 motion-reduce:transition-none"
            />
          </summary>
          <p className="border-t border-border bg-surface/40 px-5 py-4 text-[14px] leading-relaxed text-muted-foreground">
            {answer}
          </p>
        </details>
      ))}
    </div>
  );
}
