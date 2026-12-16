import { useEffect, useRef, useState, type ReactNode } from "react";

type Direction = "up" | "left" | "right" | "scale" | "fade";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  direction?: Direction;
  className?: string;
  /** Re-trigger on every entry (default: only first time) */
  repeat?: boolean;
  /** Visibility threshold 0-1 (default: 0.15) */
  threshold?: number;
}

const directionInitial: Record<Direction, string> = {
  up: "opacity-0 translate-y-8",
  left: "opacity-0 -translate-x-3",
  right: "opacity-0 translate-x-3",
  scale: "opacity-0 scale-95",
  fade: "opacity-0",
};

const directionFinal = "opacity-100 translate-y-0 translate-x-0 scale-100";

const Reveal = ({
  children,
  delay = 0,
  duration = 700,
  direction = "up",
  className = "",
  repeat = false,
  threshold = 0.15,
}: RevealProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (!("IntersectionObserver" in window)) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let observer: IntersectionObserver | undefined;
    function sync() {
      observer?.disconnect();
      if (reduced.matches || (!repeat && el.getBoundingClientRect().top < window.innerHeight)) {
        setVisible(true);
        return;
      }
      setVisible(false);
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisible(true);
            if (!repeat) observer?.disconnect();
          } else if (repeat) setVisible(false);
        },
        { threshold, rootMargin: "0px 0px 24px 0px" },
      );
      observer.observe(el);
    }
    sync();
    reduced.addEventListener("change", sync);
    return () => {
      reduced.removeEventListener("change", sync);
      observer?.disconnect();
    };
  }, [repeat, threshold]);

  return (
    <div
      ref={ref}
      className={`el-reveal ease-out ${visible ? directionFinal : directionInitial[direction]} ${className}`}
      style={{
        transitionProperty: visible ? "transform, opacity" : "none",
        transitionDelay: `${delay}ms`,
        transitionDuration: `${duration}ms`,
      }}
    >
      {children}
    </div>
  );
};

export default Reveal;
