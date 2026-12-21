import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { AnimatePresence, motion as Motion } from "framer-motion";
import {
  FileText,
  FileCode,
  FileJson,
  FolderOpen,
  ArrowRight,
  Github,
  Mail,
  MapPin,
} from "lucide-react";
import { fileSystem } from "../data/fileSystem";
import { profile } from "../data/profile";
import FileGrid from "../components/FileGrid";
import Notepad from "../components/Notepad";
import "../css/Explorer.css";

function accentFor(name) {
  if (name.endsWith(".json")) return "#64d2ff";
  if (name.endsWith(".js")) return "#ffd60a";
  if (name.endsWith(".md")) return "#0a84ff";
  return "#8e8e93";
}

function iconFor(name) {
  if (name.endsWith(".json")) return <FileJson />;
  if (name.endsWith(".js")) return <FileCode />;
  return <FileText />;
}

export default function FolderPage({ folderId: folderIdProp }) {
  const params = useParams();
  const folderId = folderIdProp || params.folderId || "root";
  const files = fileSystem[folderId] || [];
  const [activeFile, setActiveFile] = useState(null);

  const items = files.map((file) => ({
    id: file.id,
    name: file.name,
    content: file.content,
    accent: accentFor(file.name),
    icon: iconFor(file.name),
  }));

  return (
    <div className="folder-page-container">
      {folderId === "root" && <ProfileHero />}
      {items.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">
            <FolderOpen size={32} />
          </span>
          <strong>This folder is empty</strong>
          <span>Nothing to show here yet.</span>
        </div>
      ) : (
        <FileGrid
          items={items}
          activeId={activeFile?.id}
          onOpen={setActiveFile}
        />
      )}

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
    </div>
  );
}

function ProfileHero() {
  return (
    <Motion.section
      className="profile-hero"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="hero-main">
        <span className="hero-eyebrow">
          <span className="live-dot" /> Available to collaborate
        </span>
        <h2 className="hero-title">
          Hi, I&apos;m <span>{profile.name}</span>
        </h2>
        <p className="hero-role">{profile.role}</p>
        <p className="hero-tagline">{profile.tagline}</p>

        <div className="hero-actions">
          <Link to="/folder/projects" className="hero-btn hero-btn-primary">
            Explore my work <ArrowRight size={16} />
          </Link>
          <a href={`mailto:${profile.email}`} className="hero-btn">
            <Mail size={16} /> Get in touch
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="hero-icon-btn"
            aria-label="GitHub profile"
            title="GitHub"
          >
            <Github size={17} />
          </a>
        </div>

        <span className="hero-location">
          <MapPin size={13} /> {profile.location}
        </span>
      </div>

      <div className="hero-aside">
        <div className="hero-stats">
          {profile.stats.map((stat) => (
            <div className="hero-stat" key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
        <div className="hero-skills">
          <span className="hero-skills-title">Toolkit</span>
          <div className="skill-cloud">
            {profile.skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </div>
      </div>
    </Motion.section>
  );
}
