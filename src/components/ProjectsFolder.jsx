import { useId, useState } from "react";
import {
  AnimatePresence,
  motion as Motion,
  useReducedMotion,
} from "framer-motion";
import { ArrowUpRight, FolderOpen, Layers3 } from "lucide-react";
import { fileSystem } from "../data/fileSystem";
import { projects } from "../data/projects";
import Notepad from "./Notepad";
import "../css/Explorer.css";

const FILTERS = ["All", "Web", "Game", "Desktop"];

export default function ProjectsFolder() {
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState(null);
  const reduce = useReducedMotion();
  const uid = useId();

  const visible = filter === "All"
    ? projects
    : projects.filter((project) => project.category === filter);

  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: reduce ? 0 : 0.06,
        delayChildren: reduce ? 0 : 0.04,
      },
    },
  };

  const card = {
    hidden: { opacity: 0, y: reduce ? 0 : 18, scale: reduce ? 1 : 0.97 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: reduce
        ? { duration: 0.2 }
        : { type: "spring", stiffness: 320, damping: 26 },
    },
  };

  const activeContent = active
    ? fileSystem.projects.find((file) => file.id === active.id)?.content || ""
    : "";

  return (
    <div className="projects-page">
      <header className="projects-intro">
        <span className="projects-eyebrow">
          <Layers3 size={13} /> Selected work
        </span>
        <h2>Things I&apos;ve built</h2>
        <p>
          Small projects, class projects, and experiments — each one taught me
          something new. Tap a card to read the notes.
        </p>

        <div className="projects-filter" role="tablist" aria-label="Filter projects">
          {FILTERS.map((option) => (
            <button
              key={option}
              type="button"
              role="tab"
              aria-selected={filter === option}
              className={filter === option ? "is-selected" : ""}
              onClick={() => setFilter(option)}
            >
              {filter === option && (
                <Motion.span
                  layoutId={`projects-filter-${uid}`}
                  className="projects-filter-pill"
                  transition={
                    reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }
                  }
                />
              )}
              <span className="projects-filter-label">{option}</span>
            </button>
          ))}
        </div>
      </header>

      <Motion.div
        className="projects-grid"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <AnimatePresence mode="popLayout">
          {visible.map((project) => (
            <Motion.button
              key={project.id}
              type="button"
              className="project-card"
              style={{ "--project-accent": project.accent }}
              variants={card}
              initial="hidden"
              animate="show"
              exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.16 } }}
              layout
              whileHover={reduce ? undefined : { y: -6, scale: 1.012 }}
              whileTap={{ scale: 0.985 }}
              onClick={() => setActive(project)}
              aria-label={`Open notes for ${project.title}`}
            >
              <span className="project-card-top">
                <span className="project-art">
                  <FolderOpen size={22} />
                </span>
                <span className="project-status">{project.status}</span>
              </span>

              <span className="project-category">{project.category}</span>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-summary">{project.summary}</p>

              <span className="project-tags">
                {project.stack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </span>

              <span className="project-card-footer">
                <span>
                  {project.role} · {project.year}
                </span>
                <span className="project-open">
                  Notes <ArrowUpRight size={14} />
                </span>
              </span>
            </Motion.button>
          ))}
        </AnimatePresence>
      </Motion.div>

      <AnimatePresence>
        {active && (
          <Notepad
            key="project-notes"
            title={`${active.title}.md`}
            content={activeContent}
            onClose={() => setActive(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
