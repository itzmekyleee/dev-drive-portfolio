import { useState, useEffect } from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";
import { FileCode, Folder, Loader2, AlertCircle, Inbox } from "lucide-react";
import FileGrid from "../components/FileGrid";
import Notepad from "../components/Notepad";
import "../css/Explorer.css";

const GITHUB_USER = "itzmekyleee";

// Authenticated endpoint (via the dev proxy) so private repos are included.
const AUTH_ENDPOINT = `/api/github/user/repos?affiliation=owner&visibility=all&sort=updated&per_page=100`;
// Public fallback for when the proxy (and/or token) is unavailable.
const PUBLIC_ENDPOINT = `https://api.github.com/users/${GITHUB_USER}/repos?type=owner&sort=updated&per_page=100`;

// Descriptions shown in the portfolio, keyed by repository name. GitHub's own
// description is used as a fallback for any repo not listed here.
const REPO_DESCRIPTIONS = {
  TurnoTheAlpsHotel:
    "An Android hotel-booking app for tourists exploring the Alps. Browse a catalog of hotels with cover photos and detailed info, then book — built in Kotlin with Jetpack Compose and bundled JSON hotel data.",
  cue: "A Kotlin/Jetpack Compose study app for spaced-repetition learning. Organize subjects, flashcards, and notes, then review due cards using a Leitner-box scheduler (1/3/7-day intervals). Backed by a local Room database.",
  TurnoLab2:
    "A Jetpack Compose lab exercise — a simple profile screen with a rounded avatar, name, role, and contact details, used to practice Kotlin Compose layouts and Material 3 theming.",
  Waveform:
    "A fully offline, browser-based music player built with React. Load a local folder or drag in tracks, then play, shuffle, and search — with ID3 metadata, waveform visualization, themes, and zero network requests.",
};

const LANG_COLORS = {
  javascript: "#ffd60a",
  typescript: "#64d2ff",
  kotlin: "#bf5af2",
  python: "#0a84ff",
  "c#": "#30d158",
  java: "#ff9f0a",
  html: "#ff9f0a",
  css: "#0a84ff",
  gdscript: "#64d2ff",
  php: "#bf5af2",
};

function repoToFile(repo) {
  const description =
    REPO_DESCRIPTIONS[repo.name] ||
    repo.description ||
    "No description provided.";
  const topics = repo.topics?.length ? repo.topics.join(", ") : "-";
  const content = `Repository : ${repo.name}

Description:
${description}

Language   : ${repo.language || "N/A"}
Stars      : ${repo.stargazers_count}
Forks      : ${repo.forks_count}
Visibility : ${repo.private ? "Private" : "Public"}
Updated    : ${new Date(repo.updated_at).toLocaleString()}

URL        : ${repo.html_url}
Topics     : ${topics}`;

  return {
    id: repo.id,
    name: `${repo.name}.md`,
    content,
    language: repo.language,
    private: repo.private,
  };
}

const stateVariants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.2 } },
};

export default function GitHubFolder() {
  const [repos, setRepos] = useState([]);
  const [status, setStatus] = useState("loading");
  const [usingToken, setUsingToken] = useState(false);
  const [activeFile, setActiveFile] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      setStatus("loading");
      try {
        let res = await fetch(AUTH_ENDPOINT, { signal: controller.signal });

        if (res.ok) {
          setUsingToken(true);
        } else {
          res = await fetch(PUBLIC_ENDPOINT, { signal: controller.signal });
          setUsingToken(false);
        }

        if (!res.ok) throw new Error(`GitHub responded with ${res.status}`);

        const data = await res.json();
        setRepos(data.map(repoToFile));
        setStatus("ready");
      } catch (err) {
        if (err.name === "AbortError") return;
        setStatus("error");
      }
    }

    load();
    return () => controller.abort();
  }, []);

  if (status === "loading") {
    return (
      <div className="folder-page-container">
        <Motion.div
          className="github-status"
          variants={stateVariants}
          initial="hidden"
          animate="show"
        >
          <span className="status-icon-ring">
            <Loader2 size={30} className="github-spinner" />
          </span>
          <strong className="status-title">Syncing repositories…</strong>
          <span className="status-hint">
            Connecting to the GitHub API
          </span>
        </Motion.div>
        <div className="skeleton-grid" aria-hidden="true">
          {[0, 1, 2, 3, 4, 5].map((n) => (
            <div key={n} className="skeleton-tile" />
          ))}
        </div>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="folder-page-container">
        <Motion.div
          className="github-status"
          variants={stateVariants}
          initial="hidden"
          animate="show"
        >
          <span className="status-icon-ring is-error">
            <AlertCircle size={30} />
          </span>
          <strong className="status-title">Could not reach GitHub</strong>
          <span className="status-hint">Please try again later.</span>
        </Motion.div>
      </div>
    );
  }

  if (repos.length === 0) {
    return (
      <div className="folder-page-container">
        <Motion.div
          className="github-status"
          variants={stateVariants}
          initial="hidden"
          animate="show"
        >
          <span className="status-icon-ring">
            <Inbox size={30} />
          </span>
          <strong className="status-title">No repositories found</strong>
          <span className="status-hint">
            There are no public repositories to display.
          </span>
        </Motion.div>
      </div>
    );
  }

  const items = repos.map((repo) => ({
    id: repo.id,
    name: repo.name,
    content: repo.content,
    accent: LANG_COLORS[(repo.language || "").toLowerCase()] || "#8e8e93",
    meta: repo.language || (repo.private ? "private" : "repository"),
    icon: repo.language ? <FileCode /> : <Folder />,
  }));

  return (
    <div className="folder-page-container">
      <FileGrid items={items} activeId={activeFile?.id} onOpen={setActiveFile} />

      <AnimatePresence>
        {activeFile && (
          <Notepad
            key="notepad"
            title={activeFile.name}
            content={activeFile.content}
            onClose={() => setActiveFile(null)}
          />
        )}
      </AnimatePresence>

      <Motion.div
        className="github-source"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        Synced live from GitHub {usingToken ? "(incl. private)" : "(public only)"}
      </Motion.div>
    </div>
  );
}
