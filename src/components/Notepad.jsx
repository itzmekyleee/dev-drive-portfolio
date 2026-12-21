import { useEffect } from "react";
import { createPortal } from "react-dom";
import { motion as Motion, useReducedMotion } from "framer-motion";
import { X, FileText } from "lucide-react";
import "../css/Explorer.css";

export default function Notepad({ title, content, onClose }) {
  const reduce = useReducedMotion();

  useEffect(() => {
    function handleKey(event) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return createPortal(
    <Motion.div
      className="sheet-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduce ? 0.1 : 0.22 }}
      onClick={onClose}
    >
      <Motion.div
        className="sheet"
        role="dialog"
        aria-modal="true"
        aria-label={`${title} preview`}
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 48 }}
        animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
        exit={reduce ? { opacity: 0 } : { opacity: 0, y: 48 }}
        transition={
          reduce
            ? { duration: 0.12 }
            : { type: "spring", stiffness: 300, damping: 30 }
        }
        onClick={(event) => event.stopPropagation()}
      >
        <span className="sheet-grabber" aria-hidden="true" />

        <header className="sheet-header">
          <span className="sheet-icon">
            <FileText size={16} />
          </span>
          <span className="sheet-title">{title}</span>
          <button
            className="sheet-close"
            onClick={onClose}
            aria-label="Close preview"
          >
            <X size={16} />
          </button>
        </header>

        <div className="sheet-body">
          <p className="sheet-content">{content}</p>
        </div>
      </Motion.div>
    </Motion.div>,
    document.body
  );
}
