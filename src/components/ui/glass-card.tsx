import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  strong?: boolean;
  title?: string;
  subtitle?: string;
}

export function GlassCard({
  children,
  className,
  strong,
  title,
  subtitle,
}: GlassCardProps) {
  return (
    <section
      className={cn(strong ? "glass-strong" : "glass", "p-6", className)}
      aria-labelledby={title ? "card-title" : undefined}
    >
      {(title || subtitle) && (
        <header className="mb-4">
          {title && (
            <h2 id="card-title" className="text-lg font-semibold">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="mt-1 text-sm opacity-70">{subtitle}</p>
          )}
        </header>
      )}
      {children}
    </section>
  );
}
