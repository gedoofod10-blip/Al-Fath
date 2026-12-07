import { useEffect, useRef, useState, type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

// ---------------------------------------------------------------------------
// مكوّن الظهور التدريجي عند التمرير
// ---------------------------------------------------------------------------
export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${className} transition-all duration-700 ease-out will-change-transform ${
        visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

// ---------------------------------------------------------------------------
// عنوان قسم موحد وأنيق
// ---------------------------------------------------------------------------
export function SectionHeading({
  label,
  icon: Icon,
  title,
  highlight,
  subtitle,
  dark = false,
}: {
  label: string;
  icon: LucideIcon;
  title: string;
  highlight?: string;
  subtitle?: string;
  dark?: boolean;
}) {
  return (
    <div className="mx-auto mb-14 max-w-3xl text-center">
      <Reveal>
        <span
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-bold ${
            dark
              ? "border-amber-400/30 bg-amber-400/10 text-amber-300"
              : "border-sky-200 bg-sky-50 text-sky-700"
          }`}
        >
          <Icon className="size-4" />
          {label}
        </span>
      </Reveal>
      <Reveal delay={80}>
        <h2
          className={`mt-5 text-3xl font-black leading-[1.3] sm:text-4xl lg:text-[2.75rem] ${
            dark ? "text-white" : "text-slate-900"
          }`}
        >
          {title}{" "}
          {highlight && <span className="text-gold-gradient">{highlight}</span>}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={150}>
          <p
            className={`mt-4 text-base leading-relaxed sm:text-lg ${
              dark ? "text-slate-400" : "text-slate-600"
            }`}
          >
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
}
