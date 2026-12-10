import { useEffect, useState } from "react";

interface TypeWriterProps {
  text: string;
  delay?: number;
  speed?: number;
}

const TypeWriter = ({ text, delay = 0 }: TypeWriterProps) => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [revealDone, setRevealDone] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mql.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    mql.addEventListener("change", handleChange);

    if (mql.matches) {
      setRevealDone(true);
      return () => mql.removeEventListener("change", handleChange);
    }

    const timer = setTimeout(() => {
      setRevealDone(true);
    }, Math.max(200, delay * 1000));

    return () => {
      clearTimeout(timer);
      mql.removeEventListener("change", handleChange);
    };
  }, [delay]);

  return (
    <span className="relative inline">
      <span
        className={`transition-colors duration-700 ${
          prefersReducedMotion || revealDone ? "text-foreground" : "text-foreground/80"
        }`}
      >
        {text}
      </span>
      {!prefersReducedMotion && (
        <span
          aria-hidden="true"
          className="inline-block w-2 h-4 bg-nothing-red ml-1 align-middle animate-pulse"
        />
      )}
    </span>
  );
};

export default TypeWriter;
