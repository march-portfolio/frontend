import Image from "next/image";
import Link from "next/link";
import { Dropdown } from "@/shared/dropdown/Dropdown";
import { softwareProjects } from "@/data/portfolio";
import {
  aboutProfile,
  beyondTheScreen,
  howIWork,
  quickFacts,
  socialChannels,
  talkToMeAbout,
} from "@/data/about";
import { pageMetadata } from "@/lib/seo";
import profilePhoto from "@/assets/Profile.jpg";
import "./about.scss";

export const metadata = pageMetadata("/pages/about");

export default function AboutPage() {
  return (
    <main id="main-content" tabIndex={-1} className="about-page">
      <section className="about-hero" aria-label="About March">
        <div className="about-hero-media">
          <Image
            src={profilePhoto}
            alt="Tanuphat Sojindamanee (March) portrait"
            width={168}
            height={168}
            className="about-avatar"
            priority
          />
        </div>

        <div className="about-hero-body">
          <span className="about-eyebrow">{aboutProfile.publicName}</span>
          <h1 className="about-title">{aboutProfile.fullName}</h1>
          <p className="about-role">{aboutProfile.roleLine}</p>
          <p className="about-intro">{aboutProfile.intro}</p>
          <p className="about-peer-note">{aboutProfile.peerNote}</p>

          <div className="about-chip-row">
            {aboutProfile.chips.map((chip) => (
              <span key={chip} className="about-chip">
                {chip}
              </span>
            ))}
          </div>

          <div className="about-cta-row">
            <Link href="/software" className="about-btn-primary">
              Engineering projects <i className="bi bi-arrow-right" aria-hidden="true"></i>
            </Link>
            <a
              href="/resume.pdf"
              download="MarchTanu-Resume.pdf"
              className="about-btn-secondary"
            >
              <i className="bi bi-download" aria-hidden="true"></i>
              Resume (PDF)
            </a>
            <Link href="/pages/contact" className="about-btn-secondary">
              Say hi
            </Link>
          </div>
        </div>
      </section>

      <section className="about-overview-grid" aria-label="Quick facts and working style">
        <div className="editorial-card">
          <span className="card-eyebrow">Quick Snapshot</span>
          <h2 className="card-heading">At a glance</h2>
          <div className="apple-spec-grid">
            {quickFacts.map((fact) => (
              <div className="spec-row" key={fact.label}>
                <span className="spec-label">{fact.label}</span>
                <span className="spec-value">{fact.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="editorial-card">
          <span className="card-eyebrow">Working Style</span>
          <h2 className="card-heading">How I like to build &amp; collaborate</h2>
          <div className="principles-list">
            {howIWork.map((item) => (
              <div className="principle-item" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="personal-section" aria-labelledby="beyond-screen-heading">
        <div className="section-head">
          <span className="card-eyebrow">For Friends &amp; Potential Peers</span>
          <h2 id="beyond-screen-heading" className="section-title">
            Beyond the code editor
          </h2>
          <p className="section-lead">
            A closer look at what I enjoy studying, training for, watching, and
            tinkering with outside work.
          </p>
        </div>

        <div className="personal-bento">
          {beyondTheScreen.map((card) => (
            <article key={card.id} className="personal-card">
              <span className="personal-eyebrow">{card.eyebrow}</span>
              <h3 className="personal-title">{card.title}</h3>
              <p className="personal-desc">{card.description}</p>
              <div className="personal-tags">
                {card.tags.map((tag) => (
                  <span key={tag} className="personal-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="peer-connect-card" aria-labelledby="talk-to-me-heading">
        <div className="peer-connect-copy">
          <span className="card-eyebrow">Open Door</span>
          <h2 id="talk-to-me-heading" className="card-heading">
            Good reasons to message me
          </h2>
          <ul className="talk-list">
            {talkToMeAbout.map((topic) => (
              <li key={topic}>
                <i className="bi bi-arrow-right-short" aria-hidden="true"></i>
                <span>{topic}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="peer-connect-links">
          <span className="connect-caption">Find me on</span>
          <div className="social-grid">
            {socialChannels.map((channel) => (
              <a
                key={channel.key}
                className={`social-pill ${channel.className}`}
                href={channel.href}
                {...(channel.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                <i className={`bi ${channel.icon}`} aria-hidden="true"></i>
                <span>{channel.label}</span>
              </a>
            ))}
          </div>
          <Link href="/acting-modeling" className="apple-link">
            Also explore acting &amp; creative work
            <i className="bi bi-arrow-right-short" aria-hidden="true"></i>
          </Link>
        </div>
      </section>

      <section className="experience-section" aria-label="Full project history">
        <div className="section-head compact">
          <span className="card-eyebrow">Track Record</span>
          <h2 className="section-title">Work &amp; project timeline</h2>
        </div>

        <Dropdown label="Professional & client work" defaultOpen>
          {softwareProjects
            .filter((project) => project.category === "Client work")
            .map((project) => (
              <div className="apple-milestone" key={project.id}>
                <h3 className="milestone-title">{project.title}</h3>
                <div className="milestone-meta">
                  {project.role} · {project.status}
                </div>
                <p className="milestone-desc">{project.description}</p>
              </div>
            ))}
        </Dropdown>

        <Dropdown label="Personal projects & earlier builds">
          {softwareProjects
            .filter((project) => project.category !== "Client work")
            .map((project) => (
              <div className="apple-milestone" key={project.id}>
                <h3 className="milestone-title">{project.title}</h3>
                <div className="milestone-meta">
                  {project.role} · {project.status}
                </div>
                <p className="milestone-desc">{project.description}</p>
              </div>
            ))}
        </Dropdown>
      </section>
    </main>
  );
}
