import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  PhoneIcon,
} from "@/components/icons";
import { ScrollReveal } from "@/components/scroll-reveal";
import { portfolio as p } from "@/lib/portfolio";
import { siteDescription, siteUrl } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const display = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

export default function Home() {
  const [first, ...rest] = p.name.split(" ");
  const last = rest.join(" ");

  const contacts = [
    { key: "email", label: "Email", icon: MailIcon, value: p.contact.email, href: `mailto:${p.contact.email}` },
    { key: "phone", label: "Phone", icon: PhoneIcon, value: p.contact.phone, href: telHref(p.contact.phone) },
    { key: "github", label: "GitHub", icon: GithubIcon, value: display(p.contact.github), href: p.contact.github },
    { key: "linkedin", label: "LinkedIn", icon: LinkedinIcon, value: display(p.contact.linkedin), href: p.contact.linkedin },
  ].filter((c) => c.value);

  const experienceGroups = [
    { type: "full-time", title: "Full-time" },
    { type: "internship", title: "Internship" },
  ]
    .map((g) => ({ ...g, items: p.experience.filter((e) => e.type === g.type) }))
    .filter((g) => g.items.length > 0);

  // Structured data so search engines can identify the person the page is about.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: p.name,
    jobTitle: p.role,
    description: siteDescription,
    url: siteUrl,
    image: new URL(p.photo, siteUrl).href,
    address: p.location,
    sameAs: [p.contact.github, p.contact.linkedin].filter(Boolean),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\u003c") }}
      />
      <div className="topbar">
        <div className="wrap">
          <a href="#top" className="mark" aria-label={`${p.name}, back to top`}>
            YK
          </a>
          <nav className="topnav" aria-label="Sections">
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#stack">Tech stack</a>
            <a href="#certifications">Certifications</a>
            <a href="#education">Education</a>
            <a href="#beyond">Beyond work</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </div>

      <main id="top" className="wrap">
        <header className="hero">
          <div className="hero-title">
            {p.photo && (
              <Image className="hero-photo" src={p.photo} alt="" width={200} height={200} loading="eager" />
            )}
            <h1 className="hero-name" aria-label={p.name}>
              <span className="hero-line" aria-hidden="true">
                <span>{first}</span>
              </span>
              {last && (
                <span className="hero-line" aria-hidden="true">
                  <span>{last}</span>
                </span>
              )}
            </h1>
          </div>
          <p className="hero-meta">
            <strong>{p.role}</strong>, {p.location}
          </p>
          {p.contact.email && (
            <a className="hero-email" href={`mailto:${p.contact.email}`}>
              {p.contact.email}
            </a>
          )}
          <div>
            <a
              className="hero-resume"
              href={p.resume || "#"}
              {...(p.resume.startsWith("http")
                ? { target: "_blank", rel: "noopener noreferrer" }
                : { download: Boolean(p.resume) })}
            >
              Download resume (PDF)
            </a>
          </div>
        </header>

        <section className="section" aria-labelledby="summary-h">
          <h2 id="summary-h">Professional summary</h2>
          <div className="section-body">
            <p className="summary">{p.summary}</p>
          </div>
        </section>

        <section className="section" id="experience" aria-labelledby="experience-h">
          <h2 id="experience-h">Experience</h2>
          <div className="section-body subsections">
            {experienceGroups.map((g) => (
              <div key={g.type}>
                <h3 className="subsection-title">{g.title}</h3>
                <div className="entries">
                  {g.items.map((e, i) => (
                    <article key={i}>
                      <div className="entry-head">
                        <h4 className="entry-title">{e.role}</h4>
                        <span className="entry-period">{e.period}</span>
                      </div>
                      <p className="entry-sub">
                        <span className="org">{e.company}</span>
                        {e.location && `, ${e.location}`}
                      </p>
                      {e.points.length > 0 && (
                        <ul className="points">
                          {e.points.map((pt, j) => (
                            <li key={j}>{pt}</li>
                          ))}
                        </ul>
                      )}
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section" id="projects" aria-labelledby="projects-h">
          <h2 id="projects-h">Projects</h2>
          <div className="section-body entries">
            {p.projects.map((pr, i) => (
              <article key={i}>
                <div className="entry-head">
                  <h3 className="entry-title">{pr.name}</h3>
                  <span className="entry-period">{pr.period}</span>
                </div>
                <p className="entry-sub">{pr.tech.join(", ")}</p>
                <p className="entry-details">{pr.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="stack" aria-labelledby="stack-h">
          <h2 id="stack-h">Tech stack</h2>
          <dl className="section-body stack">
            {p.techStack.map((g, i) => (
              <div className="stack-row" key={i}>
                <dt>{g.group}</dt>
                <dd>{g.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="section" id="certifications" aria-labelledby="certifications-h">
          <h2 id="certifications-h">Certifications</h2>
          <div className="section-body entries">
            {p.certifications.map((c, i) => (
              <article key={i}>
                <div className="entry-head">
                  <h3 className="entry-title">{c.name}</h3>
                  <span className="entry-period">{c.year}</span>
                </div>
                <p className="entry-sub">
                  <span className="org">{c.issuer}</span>
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="education" aria-labelledby="education-h">
          <h2 id="education-h">Education</h2>
          <div className="section-body entries">
            {p.education.map((e, i) => (
              <article key={i}>
                <div className="entry-head">
                  <h3 className="entry-title">{e.degree}</h3>
                  <span className="entry-period">{e.period}</span>
                </div>
                <p className="entry-sub">
                  <span className="org">{e.school}</span>
                </p>
                {e.details && <p className="entry-details">{e.details}</p>}
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="beyond" aria-labelledby="beyond-h">
          <h2 id="beyond-h">Beyond work</h2>
          <div className="section-body">
            <p>{p.beyondWork}</p>
          </div>
        </section>

        <section className="section" id="contact" aria-labelledby="contact-h">
          <h2 id="contact-h">Contact</h2>
          <div className="section-body contact">
            {contacts.map(({ key, label, icon: Icon, value, href }) => (
              <a
                key={key}
                className="contact-link"
                href={href}
                {...(key === "github" || key === "linkedin"
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                <Icon />
                <span className="contact-label">{label}</span>
                <span className="contact-value">{value}</span>
                <ArrowIcon className="contact-go" width={18} height={18} />
              </a>
            ))}
          </div>
        </section>
      </main>
      <ScrollReveal />

      <footer className="footer">
        <div className="wrap">{p.name}</div>
      </footer>
    </>
  );
}
