import { useRef } from "react";
import {
  motion as Motion,
  useReducedMotion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

export default function FileGrid({ items, activeId, onOpen }) {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: reduce ? 0 : 0.05,
        delayChildren: reduce ? 0 : 0.06,
      },
    },
  };

  const tile = {
    hidden: {
      opacity: 0,
      y: reduce ? 0 : 22,
      scale: reduce ? 1 : 0.9,
    },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: reduce
        ? { duration: 0.2 }
        : { type: "spring", stiffness: 360, damping: 26 },
    },
  };

  return (
    <Motion.div
      className="file-grid"
      variants={container}
      initial="hidden"
      animate="show"
    >
      {items.map((item) => (
        <FileTile
          key={item.id}
          item={item}
          variants={tile}
          reduce={reduce}
          isActive={activeId === item.id}
          onOpen={onOpen}
        />
      ))}
    </Motion.div>
  );
}

function FileTile({ item, variants, reduce, isActive, onOpen }) {
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), {
    stiffness: 260,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), {
    stiffness: 260,
    damping: 20,
  });
  const glareX = useTransform(mx, [-0.5, 0.5], ["0%", "100%"]);
  const glareY = useTransform(my, [-0.5, 0.5], ["0%", "100%"]);
  const glareOpacity = useMotionValue(0);
  const glareBg = useTransform(
    [glareX, glareY],
    ([gx, gy]) =>
      `radial-gradient(circle at ${gx} ${gy}, rgba(255,255,255,0.28), rgba(255,255,255,0) 60%)`
  );

  function handleMove(event) {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    mx.set(px);
    my.set(py);
    glareOpacity.set(1);
  }

  function handleLeave() {
    mx.set(0);
    my.set(0);
    glareOpacity.set(0);
  }

  return (
    <Motion.div
      ref={ref}
      className={`file-item ${isActive ? "active" : ""}`}
      style={{
        "--accent": item.accent,
        rotateX: reduce ? 0 : rotateX,
        rotateY: reduce ? 0 : rotateY,
        transformPerspective: 700,
      }}
      variants={variants}
      whileHover={reduce ? undefined : { y: -8, scale: 1.04 }}
      whileTap={reduce ? undefined : { scale: 0.97 }}
      transition={{ type: "spring", stiffness: 420, damping: 24 }}
      role="button"
      tabIndex={0}
      aria-pressed={isActive}
      aria-label={`Open ${item.name}`}
      onClick={() => onOpen(item)}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onOpen(item);
        }
      }}
    >
      <Motion.span
        className="file-glare"
        aria-hidden="true"
        style={{ opacity: glareOpacity, background: glareBg }}
      />
      <Motion.span
        className="file-icon"
        whileHover={reduce ? undefined : { scale: 1.1, rotate: -4, z: 18 }}
        transition={{ type: "spring", stiffness: 420, damping: 16 }}
      >
        {item.icon}
      </Motion.span>
      <span className="file-label">{item.name}</span>
      {item.meta && (
        <span className="file-meta">
          <span className="meta-dot" />
          {item.meta}
        </span>
      )}
    </Motion.div>
  );
}
