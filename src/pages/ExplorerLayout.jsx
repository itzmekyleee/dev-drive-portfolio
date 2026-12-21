import { useState } from "react";
import { motion as Motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Folder,
  HardDrive,
  Home,
  Monitor,
  FileText,
  Music,
  Image,
  Video,
  Download,
  Trash2,
  Globe,
  Github,
  ChevronLeft,
} from "lucide-react";
import FolderPage from "./FolderPages";
import GitHubFolder from "./GitHubFolder";
import ProjectsFolder from "../components/ProjectsFolder";
import "../css/Explorer.css";

const FOLDER_LABELS = {
  root: "About Me",
  projects: "Projects",
  github: "GitHub",
};

function labelFor(folderId) {
  if (!folderId) return "Home";
  return (
    FOLDER_LABELS[folderId] ||
    folderId.charAt(0).toUpperCase() + folderId.slice(1)
  );
}

const CONTENT = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.34, ease: [0.22, 1, 0.36, 1] },
  },
  exit: { opacity: 0, y: -10, transition: { duration: 0.18 } },
};

const IOS_SPRING = { type: "spring", stiffness: 440, damping: 34 };

export default function ExplorerLayout({ initialFolder = "root" }) {
  const [history, setHistory] = useState([initialFolder]);
  const reduce = useReducedMotion();

  const current = history[history.length - 1];
  const folderLabel = labelFor(current);
  const reduceTransition = reduce ? { duration: 0 } : IOS_SPRING;

  function navigate(folder) {
    if (folder === current) return;
    setHistory((prev) => [...prev, folder]);
  }

  function goBack() {
    setHistory((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev));
  }

  return (
    <div className="explorer-window-content">
      <div className="main-layout">
        {/* Sidebar */}
        <aside className="sidebar">
          <button
            type="button"
            className="sidebar-profile"
            onClick={() => navigate("root")}
            aria-label="About Kyle"
          >
            <span className="profile-avatar" aria-hidden="true">
              KT<span className="avatar-status" />
            </span>
            <span className="profile-copy">
              <strong>Kyle Tristan Turno</strong>
              <small>Developer · Student</small>
            </span>
          </button>

          <p className="sidebar-section-title">My Computer</p>
          <SidebarLink
            label="Home"
            icon={<Home size={17} />}
            active={current === "root"}
            onClick={() => navigate("root")}
            reduce={reduce}
            transition={reduceTransition}
          />
          <SidebarLink label="Desktop" icon={<Monitor size={17} />} inactive />
          <SidebarLink label="Documents" icon={<FileText size={17} />} inactive />
          <SidebarLink label="Music" icon={<Music size={17} />} inactive />
          <SidebarLink label="Pictures" icon={<Image size={17} />} inactive />
          <SidebarLink label="Videos" icon={<Video size={17} />} inactive />
          <SidebarLink label="Downloads" icon={<Download size={17} />} inactive />
          <SidebarLink
            label="Projects"
            icon={<Folder size={17} />}
            active={current === "projects"}
            onClick={() => navigate("projects")}
            reduce={reduce}
            transition={reduceTransition}
          />
          <SidebarLink
            label="GitHub"
            icon={<Github size={17} />}
            active={current === "github"}
            onClick={() => navigate("github")}
            reduce={reduce}
            transition={reduceTransition}
          />
          <SidebarLink label="Trash" icon={<Trash2 size={17} />} inactive />

          <p className="sidebar-section-title">Devices</p>
          <div className="sidebar-item is-inactive">
            <span className="sidebar-item-inner">
              <HardDrive size={17} /> 568 GB Volume
            </span>
          </div>

          <p className="sidebar-section-title">Network</p>
          <div className="sidebar-item is-inactive">
            <span className="sidebar-item-inner">
              <Globe size={17} /> Network
            </span>
          </div>
        </aside>

        {/* Content column */}
        <section className="content-col">
          <div className="navbar">
            <button
              type="button"
              className="nav-btn"
              aria-label="Go back"
              onClick={goBack}
              disabled={history.length === 1}
            >
              <ChevronLeft size={22} strokeWidth={2.4} />
            </button>

            <span className="nav-brand">
              <HardDrive size={14} />
              dev-drive
            </span>

            <a
              className="nav-btn nav-github"
              href="https://github.com/itzmekyleee"
              target="_blank"
              rel="noreferrer"
              aria-label="Open GitHub profile"
              title="GitHub"
            >
              <Github size={17} strokeWidth={2.1} />
            </a>

            <button
              type="button"
              className="nav-btn"
              aria-label="Go to home folder"
              onClick={() => navigate("root")}
            >
              <Home size={18} strokeWidth={2.2} />
            </button>
          </div>

          <div className="page-header">
            <h1 className="page-title">{folderLabel}</h1>
            <span className="page-sub">
              /dev-drive/{current === "root" ? "about-me" : current}
            </span>
          </div>

          <main className="content-area">
            <AnimatePresence mode="wait" initial={false}>
              <Motion.div
                key={current}
                className="content-inner"
                variants={CONTENT}
                initial="hidden"
                animate="show"
                exit="exit"
              >
                {current === "github" ? (
                  <GitHubFolder />
                ) : current === "projects" ? (
                  <ProjectsFolder />
                ) : (
                  <FolderPage folderId={current} />
                )}
              </Motion.div>
            </AnimatePresence>
          </main>
        </section>
      </div>
    </div>
  );
}

function SidebarLink({ label, icon, active, inactive, onClick, reduce, transition }) {
  if (inactive) {
    return (
      <div className="sidebar-item is-inactive">
        <span className="sidebar-item-inner">
          {icon} {label}
        </span>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={`sidebar-item ${active ? "is-active" : ""}`}
      aria-current={active ? "page" : undefined}
    >
      {active && (
        <Motion.span
          layoutId="sidebar-pill"
          className="sidebar-pill"
          transition={transition}
        />
      )}
      <Motion.span
        className="sidebar-item-inner"
        whileHover={reduce ? undefined : { x: 2 }}
        transition={{ type: "spring", stiffness: 420, damping: 26 }}
      >
        {icon} {label}
      </Motion.span>
    </button>
  );
}
