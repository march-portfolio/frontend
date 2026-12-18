import Image from "next/image";
import Link from "next/link";
import img from "../assets/Profile.jpg";
import page from "./page.module.scss";
import { softwareProjects } from "@/data/portfolio";
import { socialChannels } from "@/data/about";
import { ProjectPreview } from "@/components/ProjectPreview";

const featuredIds = ["tttuniverse", "mayclinic", "axean-festival", "auhip"];

export default function Home() {
  const featuredProjects = featuredIds
    .map((id) => softwareProjects.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <main id="main-content" tabIndex={-1} className={page.pageWrapper}>
      <section className={page.heroCard} aria-label="Introduction">
        <div className={page.profileCol}>
          <Image
            className={page.Profile_pic}
            src={img}
            alt="Tanuphat Sojindamanee (March) profile photo"
            width={240}
            height={240}
            priority
          />
          <span className={page.statusTag}>
            <span className={page.statusDot} aria-hidden="true" />
            Thailand · ICT @ Mahidol
          </span>
        </div>

        <div className={page.bioCol}>
          <span className={page.eyebrow}>March (MarchTanu)</span>
          <h1 className={page.title}>Tanuphat Sojindamanee</h1>

          <p className={page.description}>
            Software developer building campaign websites, bilingual web apps,
            and local-first AI tools.
          </p>

          <p className={page.subDescription}>
            Current builds include TTTuniverse, mayclinic, and AXEAN Festival
            (Fungjai), alongside AUHIP and my acting and stage hosting work.
          </p>

          <div className={page.actionRow}>
            <Link className={page.visit_button} href="/software">
              View Selected Work <i className="bi bi-arrow-right" aria-hidden="true"></i>
            </Link>
            <a
              className={page.secondary_button}
              href="/resume.pdf"
              download="MarchTanu-Resume.pdf"
              aria-label="Download resume (PDF)"
            >
              <i className="bi bi-download" aria-hidden="true"></i>
              Download Resume
            </a>
          </div>

          <div className={page.metaLinks}>
            <div className={page.contact_field}>
              {socialChannels.map((channel) => (
                <a
                  key={channel.key}
                  className={channel.className}
                  href={channel.href}
                  aria-label={channel.label}
                  title={channel.label}
                  {...(channel.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  <i className={`bi ${channel.icon}`} aria-hidden="true"></i>
                </a>
              ))}
            </div>
            <Link className={page.textLink} href="/pages/about">
              More about March <i className="bi bi-arrow-right-short" aria-hidden="true"></i>
            </Link>
          </div>
        </div>
      </section>

      <section className={page.selectedSection} aria-labelledby="selected-work-heading">
        <div className={page.sectionHeader}>
          <div>
            <span className={page.sectionEyebrow}>Selected Work</span>
            <h2 id="selected-work-heading" className={page.sectionTitle}>
              Client platforms &amp; personal builds
            </h2>
          </div>
          <Link href="/software" className={page.sectionLink}>
            All 13 software projects <i className="bi bi-arrow-right" aria-hidden="true"></i>
          </Link>
        </div>

        <div className={page.featuredGrid}>
          {featuredProjects.map((project) => (
            <article key={project.id} className={page.featuredCard}>
              <ProjectPreview projectId={project.id} compact />
              <div className={page.featuredMeta}>
                <span className={page.featuredBadge}>{project.category}</span>
                <span className={page.featuredRole}>{project.role}</span>
              </div>
              <h3 className={page.featuredTitle}>{project.title}</h3>
              <p className={page.featuredDesc}>{project.description}</p>
              <div className={page.featuredFooter}>
                <div className={page.featuredPills}>
                  {project.techPills.slice(0, 3).map((pill) => (
                    <span key={pill} className={page.miniPill}>
                      {pill}
                    </span>
                  ))}
                </div>
                <div className={page.featuredActions}>
                  {project.primaryLink && (
                    <a
                      href={project.primaryLink.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={page.cardLink}
                    >
                      GitHub <i className="bi bi-box-arrow-up-right" aria-hidden="true"></i>
                    </a>
                  )}
                  <Link href={`/software#${project.id}`} className={page.cardLink}>
                    Details <i className="bi bi-arrow-right-short" aria-hidden="true"></i>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={page.bottomGrid} aria-label="About and contact">
        <div className={page.infoCard}>
          <span className={page.sectionEyebrow}>For Friends &amp; Peers</span>
          <h2 className={page.infoTitle}>Beyond the code editor</h2>
          <p className={page.infoDesc}>
            First-year ICT student at Mahidol, into UX craft, strength training,
            filmmaking, Persona 5, and JoJo. Read the full About page to get to
            know me better.
          </p>
          <div className={page.infoActions}>
            <Link href="/pages/about" className={page.inlineCta}>
              Read About Me <i className="bi bi-arrow-right" aria-hidden="true"></i>
            </Link>
            <Link href="/pages/works" className={page.inlineMuted}>
              Acting &amp; MC hosting
            </Link>
          </div>
        </div>

        <div className={`${page.infoCard} ${page.darkCard}`}>
          <span className={page.sectionEyebrowDark}>Start a Conversation</span>
          <h2 className={page.infoTitleDark}>Have a build, role, or idea?</h2>
          <p className={page.infoDescDark}>
            Whether it is a web application, a technical collaboration, or a
            quick peer chat, send a note with what you are working on.
          </p>
          <div className={page.infoActions}>
            <Link href="/pages/contact" className={page.lightPillCta}>
              Contact March <i className="bi bi-arrow-right" aria-hidden="true"></i>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
