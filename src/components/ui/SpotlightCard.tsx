import { useRef, type MouseEvent, type ReactNode } from "react";
import { Link } from "react-router";
import { cn } from "@/lib/utils";

type SpotlightCardProps = {
  to: string;
  label: string;
  className?: string;
  children: ReactNode;
};

export function SpotlightCard({
  to,
  label,
  className,
  children,
}: SpotlightCardProps) {
  const ref = useRef<HTMLAnchorElement | null>(null);

  const handleMouseMove = (event: MouseEvent<HTMLAnchorElement>) => {
    const element = ref.current;
    if (!element) return;

    const rect = element.getBoundingClientRect();
    element.style.setProperty("--x", `${event.clientX - rect.left}px`);
    element.style.setProperty("--y", `${event.clientY - rect.top}px`);
  };

  return (
    <Link
      ref={ref}
      to={to}
      aria-label={label}
      onMouseMove={handleMouseMove}
      className={cn(
        "group relative block overflow-hidden rounded-3xl border border-white/10 bg-card transition-colors duration-500 hover:border-pink-500/40 hover:text-inherit",
        className,
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(500px circle at var(--x) var(--y), rgb(236 72 153 / 0.12), transparent 45%)",
        }}
      />
      {children}
    </Link>
  );
}
