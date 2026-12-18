import React from "react";
import "./project-preview.scss";

interface ProjectPreviewProps {
  projectId: string;
  compact?: boolean;
}

interface PreviewMeta {
  windowLabel: string;
  badge: string;
  tone: "blue" | "sage" | "amber" | "stone" | "rose";
  variant: "campaign" | "bilingual" | "directory" | "assistant" | "editor" | "wave" | "doc" | "grid";
  lines: [string, string];
  chips: string[];
}

const previewMap: Record<string, PreviewMeta> = {
  tttuniverse: {
    windowLabel: "astro · cloudflare workers",
    badge: "Campaign Web",
    tone: "amber",
    variant: "campaign",
    lines: ["Tom Yum Week", "Edge campaign microsite"],
    chips: ["Astro", "Edge", "Campaign"],
  },
  mayclinic: {
    windowLabel: "next.js · next-intl · mysql",
    badge: "TH / EN Portal",
    tone: "sage",
    variant: "bilingual",
    lines: ["mayclinic", "Bilingual clinic web app"],
    chips: ["TH / EN", "MySQL", "S3"],
  },
  "axean-festival": {
    windowLabel: "nuxt 3 · go / gin · postgres",
    badge: "Festival Platform",
    tone: "blue",
    variant: "directory",
    lines: ["AXEAN Festival", "Artist & delegate profiles"],
    chips: ["Artists", "Delegates", "Admin"],
  },
  auhip: {
    windowLabel: "python · pyqt6 · ollama",
    badge: "Desktop AI",
    tone: "blue",
    variant: "assistant",
    lines: ["AUHIP", "Voice + local LLM routing"],
    chips: ["Voice", "Ollama", "Local"],
  },
  openmeitu: {
    windowLabel: "browser canvas · node.js",
    badge: "Photo Editor",
    tone: "rose",
    variant: "editor",
    lines: ["OpenMeitu", "Before / After · Recipes"],
    chips: ["Non-destructive", "Export"],
  },
  kinesisos: {
    windowLabel: "mediapipe · pyqt6 · win32",
    badge: "Gesture UI",
    tone: "stone",
    variant: "grid",
    lines: ["KinesisOS", "Hand tracking overlay"],
    chips: ["One Euro Filter", "Cursor"],
  },
  openfeder: {
    windowLabel: "pymupdf · fastapi · mcp",
    badge: "MCP Gateway",
    tone: "stone",
    variant: "doc",
    lines: ["OpenFeder", "PDF tools + vector strokes"],
    chips: ["Inspect", "Fill", "MCP"],
  },
  "singing-practice": {
    windowLabel: "web audio · essentia.js",
    badge: "Pitch Engine",
    tone: "amber",
    variant: "wave",
    lines: ["Pitch Practice", "Piano roll + cents feedback"],
    chips: ["Mic Live", "WAV Export"],
  },
  kindee: {
    windowLabel: "health intelligence · concept",
    badge: "Nutrition First",
    tone: "sage",
    variant: "grid",
    lines: ["Kindee", "Evidence-backed nutrition"],
    chips: ["Research", "Demos"],
  },
  stagelink: {
    windowLabel: "next.js · postgresql",
    badge: "Marketplace",
    tone: "stone",
    variant: "directory",
    lines: ["StageLink", "Performers & venue tools"],
    chips: ["Archive", "Next.js"],
  },
  blackbox: {
    windowLabel: "next.js · python · postgres",
    badge: "Audio Systems",
    tone: "blue",
    variant: "wave",
    lines: ["Blackbox", "Audio recognition & review"],
    chips: ["Capture", "Evidence"],
  },
  betterliving: {
    windowLabel: "typescript · fastify",
    badge: "Web App",
    tone: "stone",
    variant: "grid",
    lines: ["betterLiving", "Real estate platform"],
    chips: ["TypeScript", "Fastify"],
  },
  "retail-software": {
    windowLabel: "ruby on rails · postgresql",
    badge: "Business App",
    tone: "stone",
    variant: "doc",
    lines: ["B-Smart / Beautie Point", "Retail backend system"],
    chips: ["Rails", "PostgreSQL"],
  },
  "marchtanu-acting": {
    windowLabel: "marchtanu · screen & performance",
    badge: "Acting",
    tone: "rose",
    variant: "campaign",
    lines: ["March (MarchTanu)", "Screen & casting"],
    chips: ["Acting", "Performance"],
  },
  "marchtanu-content": {
    windowLabel: "marchtanu · creative",
    badge: "Creator",
    tone: "amber",
    variant: "editor",
    lines: ["Creative Content", "Visual storytelling"],
    chips: ["Content", "Creative Tech"],
  },
  "stage-hosting": {
    windowLabel: "marchtanu · live events",
    badge: "MC & Hosting",
    tone: "blue",
    variant: "campaign",
    lines: ["Stage Hosting", "Thai & English events"],
    chips: ["MC", "Moderation"],
  },
};

export function ProjectPreview({ projectId, compact = false }: ProjectPreviewProps) {
  const meta: PreviewMeta = previewMap[projectId] || {
    windowLabel: "marchtanu · software",
    badge: "Project",
    tone: "stone",
    variant: "grid",
    lines: ["Project preview", "Architecture overview"],
    chips: ["Web"],
  };

  return (
    <div
      className={`project-preview tone-${meta.tone} ${compact ? "compact" : ""}`}
      aria-hidden="true"
    >
      <div className="preview-chrome">
        <span className="chrome-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="chrome-label">{meta.windowLabel}</span>
        <span className="chrome-badge">{meta.badge}</span>
      </div>

      <div className={`preview-canvas variant-${meta.variant}`}>
        <div className="canvas-copy">
          <span className="canvas-title">{meta.lines[0]}</span>
          <span className="canvas-sub">{meta.lines[1]}</span>
          <div className="canvas-chips">
            {meta.chips.map((chip) => (
              <span key={chip} className="canvas-chip">
                {chip}
              </span>
            ))}
          </div>
        </div>

        <div className="canvas-graphic">
          {meta.variant === "wave" ? (
            <div className="graphic-bars">
              <span style={{ height: "38%" }} />
              <span style={{ height: "72%" }} />
              <span style={{ height: "54%" }} />
              <span style={{ height: "90%" }} />
              <span style={{ height: "62%" }} />
              <span style={{ height: "42%" }} />
            </div>
          ) : meta.variant === "bilingual" ? (
            <div className="graphic-bilingual">
              <span className="lang-pill active">TH</span>
              <span className="lang-pill">EN</span>
              <div className="mini-lines">
                <i />
                <i />
              </div>
            </div>
          ) : meta.variant === "assistant" ? (
            <div className="graphic-terminal">
              <span className="term-line">&gt; voice.listen()</span>
              <span className="term-line muted">route: ollama/local</span>
              <span className="term-line accent">ready · 0ms cloud</span>
            </div>
          ) : meta.variant === "editor" ? (
            <div className="graphic-split">
              <span className="split-left">RAW</span>
              <span className="split-divider" />
              <span className="split-right">EDIT</span>
            </div>
          ) : (
            <div className="graphic-blocks">
              <span className="blk wide" />
              <span className="blk" />
              <span className="blk accent" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProjectPreview;
