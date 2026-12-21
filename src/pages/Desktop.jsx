import { useEffect, useRef, useState } from "react";
import {
  motion as Motion,
  AnimatePresence,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import {
  BatteryFull,
  Command,
  Copy,
  Folder,
  Github,
  Home,
  Mail,
  Maximize2,
  Minimize2,
  Minus,
  Monitor,
  Moon,
  Search,
  Square,
  Sun,
  Trash2,
  Wifi,
  X,
} from "lucide-react";
import AuroraBackground from "../components/AuroraBackground";
import ExplorerLayout from "./ExplorerLayout";
import { profile } from "../data/profile";
import "../css/Desktop.css";

const APPS = {
  about: {
    id: "about",
    label: "About Me",
    title: "About Me — dev-drive",
    folder: "root",
    icon: <Home size={23} />,
    smallIcon: <Home size={16} />,
  },
  projects: {
    id: "projects",
    label: "Projects",
    title: "Projects — dev-drive",
    folder: "projects",
    icon: <Folder size={23} />,
    smallIcon: <Folder size={16} />,
  },
  github: {
    id: "github",
    label: "GitHub",
    title: "GitHub — dev-drive",
    folder: "github",
    icon: <Github size={23} />,
    smallIcon: <Github size={16} />,
  },
};

const CONTACT = {
  id: "contact",
  label: "Contact",
  icon: <Mail size={23} />,
  href: `mailto:${profile.email}`,
};

const DOCK_ITEMS = [APPS.about, APPS.projects, APPS.github, CONTACT];

export default function Desktop() {
  const reduce = useReducedMotion();

  // The desktop is the landing page — no window is open until you launch one.
  const [windows, setWindows] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [now, setNow] = useState(() => new Date());
  const [theme, setTheme] = useState(
    () => localStorage.getItem("devdrive-theme") || "dark"
  );

  const workspaceRef = useRef(null);
  const menuRef = useRef(null);
  const zRef = useRef(20);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#0a0a0c" : "#f2f2f7");
    localStorage.setItem("devdrive-theme", theme);
  }, [theme]);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    function handleOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    }
    window.addEventListener("pointerdown", handleOutside);
    return () => window.removeEventListener("pointerdown", handleOutside);
  }, []);

  function focusWindow(id) {
    const z = ++zRef.current;
    setWindows((prev) =>
      prev.map((win) =>
        win.id === id ? { ...win, z, minimized: false } : win
      )
    );
  }

  function openApp(id) {
    const existing = windows.find((win) => win.id === id);
    if (existing) {
      focusWindow(id);
      return;
    }

    const app = APPS[id];
    if (!app) return;
    const offset = windows.length * 26;
    setWindows((prev) => [
      ...prev,
      {
        ...app,
        x: 48 + offset,
        y: 44 + offset,
        z: ++zRef.current,
        minimized: false,
        maximized: false,
      },
    ]);
  }

  function closeWindow(id) {
    setWindows((prev) => prev.filter((win) => win.id !== id));
  }

  function minimizeWindow(id) {
    setWindows((prev) =>
      prev.map((win) => (win.id === id ? { ...win, minimized: true } : win))
    );
  }

  function toggleMaximize(id) {
    setWindows((prev) =>
      prev.map((win) =>
        win.id === id ? { ...win, maximized: !win.maximized } : win
      )
    );
    focusWindow(id);
  }

  function minimizeAll() {
    setWindows((prev) => prev.map((win) => ({ ...win, minimized: true })));
    setMenuOpen(false);
  }

  useEffect(() => {
    function handleShortcut(event) {
      if (!windows.length) return;
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "w") {
        event.preventDefault();
        setWindows((prev) => {
          const top = prev.reduce((a, b) => (a.z > b.z ? a : b));
          return prev.filter((win) => win.id !== top.id);
        });
      }
    }
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, [windows.length]);

  const time = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
  const date = now.toLocaleDateString([], {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

  return (
    <div className="desktop-root">
      <AuroraBackground />

      {/* Menu bar */}
      <header className="menu-bar">
        <div className="menu-left" ref={menuRef}>
          <button
            type="button"
            className="menu-logo"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Open dev-drive menu"
            aria-expanded={menuOpen}
          >
            <Command size={15} strokeWidth={2.4} />
          </button>

          <button
            type="button"
            className="menu-item menu-item-strong"
            onClick={() => setMenuOpen((open) => !open)}
          >
            dev-drive
          </button>
          <span className="menu-item-static">File</span>
          <span className="menu-item-static">Edit</span>
          <span className="menu-item-static">View</span>
          <span className="menu-item-static">Window</span>
          <span className="menu-item-static menu-item-hide-sm">Help</span>

          <AnimatePresence>
            {menuOpen && (
              <Motion.div
                className="menu-dropdown"
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -4, scale: 0.98 }}
                transition={{ duration: 0.16 }}
              >
                <span className="menu-dropdown-label">Open a window</span>
                {Object.values(APPS).map((app) => (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => {
                      openApp(app.id);
                      setMenuOpen(false);
                    }}
                  >
                    {app.smallIcon}
                    {app.label}
                  </button>
                ))}
                <span className="menu-dropdown-sep" />
                <button type="button" onClick={minimizeAll}>
                  <Monitor size={16} /> Show desktop
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setWindows([]);
                    setMenuOpen(false);
                  }}
                >
                  <X size={16} /> Close all windows
                </button>
              </Motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="menu-right">
          <button
            type="button"
            className="menu-status"
            onClick={() => openApp("projects")}
            aria-label="Search projects"
            title="Search projects"
          >
            <Search size={15} />
          </button>
          <button
            type="button"
            className="menu-status menu-theme-toggle"
            onClick={() => setTheme((mode) => (mode === "dark" ? "light" : "dark"))}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <button
            type="button"
            className="menu-status menu-show-desktop"
            onClick={minimizeAll}
            aria-label="Show desktop"
            title="Show desktop"
          >
            <Monitor size={15} />
          </button>
          <span className="menu-date menu-hide-sm">{date}</span>
          <span className="menu-clock">{time}</span>
          <Wifi size={15} strokeWidth={2.2} />
          <BatteryFull size={17} strokeWidth={2.1} />
        </div>
      </header>

      {/* Desktop workspace */}
      <main className="desktop-workspace" ref={workspaceRef}>
        <section className="desktop-welcome">
          <span className="welcome-kicker">
            <span className="live-dot" /> Portfolio · open for collaboration
          </span>
          <h1>
            Kyle Tristan <span>Turno</span>
          </h1>
          <p className="welcome-role">Student · Web &amp; mobile developer</p>
          <p className="welcome-tagline">{profile.tagline}</p>

          <div className="welcome-actions">
            <button
              type="button"
              className="welcome-btn welcome-btn-primary"
              onClick={() => openApp("about")}
            >
              Open About Me <Home size={15} />
            </button>
            <a
              className="welcome-btn"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
            >
              <Github size={15} /> GitHub
            </a>
          </div>

          <span className="welcome-hint">
            Click a desktop icon or use the dock below ↓
          </span>
        </section>

        <div className="desktop-icons">
          {Object.values(APPS).map((app) => (
            <button
              key={app.id}
              type="button"
              className="desktop-icon"
              onClick={() => openApp(app.id)}
              onDoubleClick={() => openApp(app.id)}
              aria-label={`Open ${app.label}`}
            >
              <span className="desktop-icon-art">{app.icon}</span>
              <span className="desktop-icon-label">{app.label}</span>
            </button>
          ))}
          <a
            className="desktop-icon"
            href={CONTACT.href}
            aria-label="Send an email"
          >
            <span className="desktop-icon-art">{CONTACT.icon}</span>
            <span className="desktop-icon-label">Contact</span>
          </a>
        </div>

        {/* Windows */}
        <AnimatePresence>
          {windows
            .filter((win) => !win.minimized)
            .map((win) => (
              <DesktopWindow
                key={win.id}
                win={win}
                workspaceRef={workspaceRef}
                reduce={reduce}
                onFocus={focusWindow}
                onClose={closeWindow}
                onMinimize={minimizeWindow}
                onMaximize={toggleMaximize}
              />
            ))}
        </AnimatePresence>
      </main>

      {/* Dock */}
      <div className="dock-wrap">
        <nav className="dock" aria-label="Dock">
          {DOCK_ITEMS.map((item) =>
            item.href ? (
              <Motion.a
                key={item.id}
                className="dock-app"
                href={item.href}
                data-tooltip={item.label}
                whileHover={reduce ? undefined : { y: -10, scale: 1.18, rotate: -4 }}
                whileTap={{ scale: 0.92 }}
                transition={{ type: "spring", stiffness: 420, damping: 20 }}
              >
                <span className="dock-app-icon">{item.icon}</span>
              </Motion.a>
            ) : (
              <Motion.button
                key={item.id}
                type="button"
                className={`dock-app ${windows.some((w) => w.id === item.id) ? "is-running" : ""}`}
                onClick={() => openApp(item.id)}
                data-tooltip={item.label}
                aria-label={`Open ${item.label}`}
                whileHover={reduce ? undefined : { y: -10, scale: 1.18, rotate: -4 }}
                whileTap={{ scale: 0.92 }}
                transition={{ type: "spring", stiffness: 420, damping: 20 }}
              >
                <span className="dock-app-icon">{item.icon}</span>
                {windows.some((w) => w.id === item.id) && (
                  <span className="dock-running" />
                )}
              </Motion.button>
            )
          )}

          <span className="dock-separator" />

          <div className="dock-app dock-app-static" data-tooltip="Trash" aria-hidden="true">
            <span className="dock-app-icon dock-trash">
              <Trash2 size={22} />
            </span>
          </div>
        </nav>
      </div>
    </div>
  );
}

function DesktopWindow({
  win,
  workspaceRef,
  reduce,
  onFocus,
  onClose,
  onMinimize,
  onMaximize,
}) {
  const x = useMotionValue(win.x);
  const y = useMotionValue(win.y);
  const windowRef = useRef(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    function syncFullscreen() {
      setIsFullscreen(document.fullscreenElement === windowRef.current);
    }
    document.addEventListener("fullscreenchange", syncFullscreen);
    return () => document.removeEventListener("fullscreenchange", syncFullscreen);
  }, []);

  function toggleFullscreen() {
    if (!windowRef.current) return;
    if (document.fullscreenElement === windowRef.current) {
      document.exitFullscreen?.();
    } else if (windowRef.current.requestFullscreen) {
      windowRef.current.requestFullscreen().catch(() => {});
    }
  }

  // Size is handled in CSS: `.is-maximized` and `.is-fullscreen` override these.
  const width = "min(920px, calc(100vw - 48px))";
  const height = "min(600px, calc(100dvh - 190px))";

  return (
    <Motion.section
      ref={windowRef}
      className={`desktop-window ${win.maximized ? "is-maximized" : ""} ${isFullscreen ? "is-fullscreen" : ""}`}
      style={{
        x,
        y,
        width,
        height,
        zIndex: win.z,
        transformOrigin: "50% 100%",
        transformPerspective: 1200,
      }}
      initial={
        reduce
          ? { opacity: 0 }
          : { opacity: 0, scale: 0.68, rotateX: -14, filter: "blur(8px)" }
      }
      animate={
        reduce
          ? { opacity: 1 }
          : { opacity: 1, scale: 1, rotateX: 0, filter: "blur(0px)" }
      }
      exit={
        reduce
          ? { opacity: 0 }
          : { opacity: 0, scale: 0.86, filter: "blur(4px)" }
      }
      transition={
        reduce
          ? { duration: 0.12 }
          : { type: "spring", stiffness: 300, damping: 24, mass: 0.9 }
      }
      drag={!win.maximized && !reduce && !isFullscreen}
      dragConstraints={workspaceRef}
      dragElastic={0.04}
      dragMomentum={false}
      whileDrag={reduce ? undefined : { scale: 1.015, rotate: -0.4 }}
      onPointerDownCapture={() => onFocus(win.id)}
      aria-label={`${win.title} window`}
    >
      <header className="window-titlebar" onDoubleClick={() => onMaximize(win.id)}>
        <span className="window-title-icon">{win.smallIcon}</span>
        <span className="window-title">{win.title}</span>

        <div className="window-controls">
          <button
            type="button"
            className="window-control"
            onClick={(event) => {
              event.stopPropagation();
              onMinimize(win.id);
            }}
            onDoubleClick={(event) => event.stopPropagation()}
            aria-label={`Minimize ${win.title}`}
            title="Minimize"
          >
            <Minus size={14} strokeWidth={2.2} />
          </button>

          <button
            type="button"
            className="window-control"
            onClick={(event) => {
              event.stopPropagation();
              onMaximize(win.id);
            }}
            onDoubleClick={(event) => event.stopPropagation()}
            aria-label={`${win.maximized ? "Restore" : "Maximize"} ${win.title}`}
            title={win.maximized ? "Restore" : "Maximize"}
          >
            {win.maximized ? (
              <Copy size={12} strokeWidth={2.2} />
            ) : (
              <Square size={12} strokeWidth={2.2} />
            )}
          </button>

          <button
            type="button"
            className={`window-control ${isFullscreen ? "is-active" : ""}`}
            onClick={(event) => {
              event.stopPropagation();
              toggleFullscreen();
            }}
            onDoubleClick={(event) => event.stopPropagation()}
            aria-label={`${isFullscreen ? "Exit" : "Enter"} full screen for ${win.title}`}
            title={isFullscreen ? "Exit full screen" : "Full screen"}
          >
            {isFullscreen ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
          </button>

          <button
            type="button"
            className="window-control window-control-close"
            onClick={(event) => {
              event.stopPropagation();
              onClose(win.id);
            }}
            onDoubleClick={(event) => event.stopPropagation()}
            aria-label={`Close ${win.title}`}
            title="Close (Ctrl/⌘ + W)"
          >
            <X size={14} strokeWidth={2.4} />
          </button>
        </div>
      </header>

      <div className="window-body">
        <ExplorerLayout key={win.id} initialFolder={win.folder} />
      </div>
    </Motion.section>
  );
}
