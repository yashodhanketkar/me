import { useEffect, useRef } from "react";

export const PageGridSpotlight = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleMouseMove = (e: MouseEvent) => {
      el.style.setProperty("--mouse-x", `${e.clientX}px`);
      el.style.setProperty("--mouse-y", `${e.clientY}px`);
      el.style.setProperty("--spotlight-opacity", "1");
    };

    const handleMouseLeave = () => {
      el.style.setProperty("--spotlight-opacity", "0");
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  const maskStyle = {
    maskImage:
      "radial-gradient(240px circle at var(--mouse-x, -999px) var(--mouse-y, -999px), black, transparent)",
    WebkitMaskImage:
      "radial-gradient(240px circle at var(--mouse-x, -999px) var(--mouse-y, -999px), black, transparent)",
    opacity: "var(--spotlight-opacity, 0)",
  };

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

      <div
        style={maskStyle}
        className="absolute inset-0 transition-opacity duration-300 dark:hidden bg-[linear-gradient(to_right,#f59e0b45_1px,transparent_1px),linear-gradient(to_bottom,#f59e0b45_1px,transparent_1px)] bg-[size:24px_24px]"
      />

      <div
        style={maskStyle}
        className="absolute inset-0 transition-opacity duration-300 hidden dark:block bg-[linear-gradient(to_right,#10b98140_1px,transparent_1px),linear-gradient(to_bottom,#10b98140_1px,transparent_1px)] bg-[size:24px_24px]"
      />

      <div className="absolute -top-24 left-1/3 h-72 w-72 rounded-full bg-amber-500/15 dark:bg-emerald-500/15 blur-3xl" />
      <div className="absolute bottom-24 -right-48 h-48 w-96 rounded-full bg-amber-500/5 dark:bg-emerald-500/5 blur-3xl" />
    </div>
  );
};
