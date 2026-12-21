import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

export default function AuroraBackground() {
  const ref = useRef(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;

    function handleMove(event) {
      if (!ref.current) return;
      const x = event.clientX / window.innerWidth - 0.5;
      const y = event.clientY / window.innerHeight - 0.5;
      ref.current.style.setProperty("--pointer-x", `${x}`);
      ref.current.style.setProperty("--pointer-y", `${y}`);
    }

    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, [reduce]);

  return (
    <div className="backdrop" ref={ref} aria-hidden="true">
      <span className="backdrop-glow glow-warm" />
      <span className="backdrop-glow glow-cool" />
      <span className="backdrop-glow glow-depth" />
      <span className="backdrop-grid" />
      <span className="backdrop-grain" />
      <span className="backdrop-vignette" />
    </div>
  );
}
