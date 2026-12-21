import { useRef } from "react";
import { Link, useLocation, useNavigate, useOutlet } from "react-router-dom";
import {
  motion as Motion,
  AnimatePresence,
  useReducedMotion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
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
  Wifi,
  Signal,
  BatteryFull,
} from "lucide-react";
import AuroraBackground from "../components/AuroraBackground";
import "../css/Explorer.css";

const FOLDER_LABELS = {
  root: "About Me",
  projects: "Projects",
  github: "GitHub",
};

function labelFor(folderId) {
  if (!folderId) return "Home";
  return (
    FOLDER_LABELS[folderId] || folderId.charAt(0).toUpperCase() + folderId.slice(1)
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

export default function ExplorerLayout() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const outlet = useOutlet();
  const reduce = useReducedMotion();

  const segment = pathname.split("/")[2];
  const folderLabel = labelFor(segment);
  const reduceTransition = reduce ? { duration: 0 } : IOS_SPRING;

  const shellRef = useRef(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const windowRotateX = useSpring(useTransform(py, [-0.5, 0.5], [3.5, -3.5]), {
    stiffness: 180,
    damping: 22,
  });
  const windowRotateY = useSpring(useTransform(px, [-0.5, 0.5], [-4.5, 4.5]), {
    stiffness: 180,
    damping: 22,
  });

  function handleShellMove(event) {
    if (reduce || !shellRef.current) return;
    const rect = shellRef.current.getBoundingClientRect();
    px.set((event.clientX - rect.left) / rect.width - 0.5);
    py.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  function handleShellLeave() {
    px.set(0);
    py.set(0);
  }

  return (
    <>
      <AuroraBackground />
      <div className="app-shell" onMouseMove={handleShellMove} onMouseLeave={handleShellLeave}>
        <Motion.div
          ref={shellRef}
          className="explorer-container"
          style={{
            rotateX: reduce ? 0 : windowRotateX,
            rotateY: reduce ? 0 : windowRotateY,
            transformPerspective: 1600,
          }}
          initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 24 }}
          animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
          transition={
            reduce
              ? { duration: 0.2 }
              : { type: "spring", stiffness: 220, damping: 26, delay: 0.04 }
          }
        >
          {/* iOS status bar */}
          <header className="statusbar">
            <span className="statusbar-time">9:41</span>
            <span className="statusbar-right">
              <Signal size={14} strokeWidth={2.4} />
              <Wifi size={15} strokeWidth={2.4} />
              <BatteryFull size={18} strokeWidth={2.2} />
            </span>
          </header>

          <div className="main-layout">
            {/* Sidebar */}
            <aside className="sidebar">
              <Link to="/folder/root" className="sidebar-profile" aria-label="About Kyle">
                <span className="profile-avatar" aria-hidden="true">
                  KT<span className="avatar-status" />
                </span>
                <span className="profile-copy">
                  <strong>Kyle Tristan Turno</strong>
                  <small>Developer · Student</small>
                </span>
              </Link>

              <p className="sidebar-section-title">My Computer</p>
              <SidebarLink
                to="/folder/root"
                label="Home"
                icon={<Home size={17} />}
                active={segment === "root"}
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
                to="/folder/projects"
                label="Projects"
                icon={<Folder size={17} />}
                active={segment === "projects"}
                reduce={reduce}
                transition={reduceTransition}
              />
              <SidebarLink
                to="/folder/github"
                label="GitHub"
                icon={<Github size={17} />}
                active={segment === "github"}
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
                  onClick={() => navigate(-1)}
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
                  onClick={() => navigate("/folder/root")}
                >
                  <Home size={18} strokeWidth={2.2} />
                </button>
              </div>

              <div className="page-header">
                <h1 className="page-title">{folderLabel}</h1>
                <span className="page-sub">
                  /dev-drive/{segment === "root" ? "about-me" : segment || "root"}
                </span>
              </div>

              <main className="content-area">
                <AnimatePresence mode="wait" initial={false}>
                  <Motion.div
                    key={pathname}
                    className="content-inner"
                    variants={CONTENT}
                    initial="hidden"
                    animate="show"
                    exit="exit"
                  >
                    {outlet}
                  </Motion.div>
                </AnimatePresence>
              </main>
            </section>
          </div>
        </Motion.div>
      </div>
    </>
  );
}

function SidebarLink({ to, label, icon, active, inactive, reduce, transition }) {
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
    <Link
      to={to}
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
    </Link>
  );
}
