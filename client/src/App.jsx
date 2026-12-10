import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  GraduationCap,
  Network,
  Cpu,
  Radio,
  BrainCircuit,
  FileText,
  Menu,
  X,
  ChevronRight,
} from "lucide-react";
import defaultPortfolio from "./defaultPortfolio.js";
import { fetchPortfolio } from "./sanityClient.js";

const researchIcons = {
  radio: Radio,
  network: Network,
  brainCircuit: BrainCircuit,
  cpu: Cpu,
};

const pageLabels = {
  home: "Home",
  about: "About",
  experience: "Experience",
  research: "Research",
  students: "Students & mentees",
  projects: "Projects",
  publications: "Publications",
  contact: "Contact",
};

function getPageFromHash() {
  const page = window.location.hash.slice(1);
  return Object.hasOwn(pageLabels, page) ? page : "home";
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(getPageFromHash);
  const [portfolio, setPortfolio] = useState(defaultPortfolio);
  const [contentError, setContentError] = useState("");
  const [cvError, setCvError] = useState("");

  async function handleCVDownload() {
    try {
      const { downloadCV } = await import("./generateCV.js");
      downloadCV(portfolio);
      setCvError("");
    } catch (error) {
      console.error("Could not generate the CV PDF.", error);
      setCvError("The CV could not be generated. Please try again later.");
    }
  }

  useEffect(() => {
    const handlePageChange = () => {
      setCurrentPage(getPageFromHash());
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    window.addEventListener("hashchange", handlePageChange);
    return () => window.removeEventListener("hashchange", handlePageChange);
  }, []);

  useEffect(() => {
    document.title = `${pageLabels[currentPage]} | Adugna Necho Mulatu`;
  }, [currentPage]);

  useEffect(() => {
    let active = true;

    fetchPortfolio()
      .then((content) => {
        if (active && content) {
          setPortfolio(content);
        }
      })
      .catch((error) => {
        console.error("Could not load published Sanity content.", error);
        if (active) {
          setContentError(
            "Live content is temporarily unavailable. Showing the saved website content instead.",
          );
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const navItems = [
    ["About", "about"],
    ["Experience", "experience"],
    ["Research", "research"],
    ...(portfolio.students.length ? [["Students", "students"]] : []),
    ["Projects", "projects"],
    ["Publications", "publications"],
  ];
  const homeMenuItems = [
    ["About", "about", "Biography, education, and recognition."],
    ["Experience", "experience", "Academic roles, fellowships, and teaching."],
    ["Research", "research", "Research areas and interests."],
    ...(portfolio.students.length
      ? [["Students", "students", "Students, mentees, and their projects."]]
      : []),
    ["Projects", "projects", "Research, software, and initiatives."],
    ["Publications", "publications", "Selected scholarly contributions."],
    ["Contact", "contact", "Contact details and professional profiles."],
  ];

  return (
    <div className="site-shell">
      <header className="site-header">
        <a href="#home" className="brand" aria-label="Home">
          <span className="brand-mark">
            <img src={portfolio.profile.portraitUrl} alt="" />
          </span>
          <span className="brand-name">{portfolio.profile.name}</span>
        </a>
        <nav
          id="primary-navigation"
          className={`nav-links ${menuOpen ? "nav-open" : ""}`}
          aria-label="Primary navigation"
        >
          {navItems.map(([label, page]) => (
            <a
              key={label}
              href={`#${page}`}
              className={currentPage === page ? "active" : undefined}
              aria-current={currentPage === page ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
          <a className="nav-contact" href="#contact">
            Get in touch <ArrowUpRight size={15} />
          </a>
          <button
            className="nav-cv"
            type="button"
            aria-label="Download curriculum vitae as PDF"
            onClick={handleCVDownload}
          >
            Download CV
          </button>
        </nav>
        <button
          className="menu-toggle"
          type="button"
          onClick={() => setMenuOpen((value) => !value)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        {contentError && (
          <p className="content-load-warning" role="status">
            {contentError}
          </p>
        )}
        {cvError && (
          <p className="content-load-warning" role="status">
            {cvError}
          </p>
        )}
        {currentPage === "home" && (
          <>
        <section id="home" className="hero section-wrap">
          <div className="hero-copy">
            <div className="availability"><span /> {portfolio.profile.availability}</div>
            <h1>{portfolio.profile.heroHeadline} <span>{portfolio.profile.heroHighlight}</span></h1>
            <p className="hero-intro">{portfolio.profile.heroIntroduction}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#research">
                Explore my research <ArrowUpRight size={17} />
              </a>
              <button
                className="button button-secondary"
                type="button"
                onClick={handleCVDownload}
              >
                <FileText size={17} /> Download CV (PDF)
              </button>
            </div>
            <div className="hero-meta">
              <span><MapPin size={15} /> {portfolio.profile.location}</span>
              <span><GraduationCap size={16} /> PhD in Computer Engineering</span>
            </div>
          </div>

        </section>

        <section className="credentials-strip">
          <div className="section-wrap credentials-inner">
            <div><span className="credential-label">CURRENT APPOINTMENTS</span><strong>{portfolio.profile.credentialInstitution}</strong></div>
            <div><span className="credential-label">DISCIPLINE</span><strong>{portfolio.profile.credentialDiscipline}</strong></div>
            <div><span className="credential-label">RESEARCH DOMAIN</span><strong>{portfolio.profile.credentialResearchDomain}</strong></div>
          </div>
        </section>
        <section className="home-menu section-wrap section-padding">
          <SectionHeading
            eyebrow="EXPLORE"
            title="Explore the website"
            description="Choose a section to learn more about my work and experience."
          />
          <nav className="home-menu-grid" aria-label="Website sections">
            {homeMenuItems.map(([label, page, description], index) => (
              <a className="home-menu-card" href={`#${page}`} key={page}>
                <span className="home-menu-number">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{label}</h3>
                  <p>{description}</p>
                </div>
                <ChevronRight size={18} aria-hidden="true" />
              </a>
            ))}
          </nav>
        </section>
          </>
        )}

        {currentPage === "about" && (
        <section id="about" className="section-wrap section-padding about-section">
          <div className="about-left">
            <SectionHeading eyebrow="ABOUT" title="Research grounded in engineering." />
          </div>
          <div className="about-content">
            <p className="about-lead">{portfolio.profile.aboutLead}</p>
            {portfolio.profile.aboutParagraphs.map((paragraph, index) => (
              <p key={`${index}-${paragraph}`}>{paragraph}</p>
            ))}
            <div className="recognition-note">
              <strong>{portfolio.award.title}</strong>
              <span>{portfolio.award.description}</span>
            </div>
            <div className="education-block">
              <h3>Education</h3>
              <ul className="education-list">
                {portfolio.education.map((item) => (
                  <li key={item._key ?? item.degree}>
                    <span>{item.period}</span>
                    <div>
                      <strong>{item.degree}</strong>
                      <small>{item.institution}</small>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <a className="text-link" href="#contact">Discuss a collaboration <ChevronRight size={16} /></a>
          </div>
        </section>
        )}

        {currentPage === "experience" && (
        <section id="experience" className="section-wrap section-padding">
          <SectionHeading
            eyebrow="EXPERIENCE & TEACHING"
            title="Academic leadership, research, and teaching"
            description="Selected professional roles, fellowships, training, and courses taught."
          />
          <div className="career-grid">
            <section className="career-panel">
              <h3>Professional experience</h3>
              <div className="experience-list">
                {portfolio.experience.map((item) => (
                  <article
                    className="experience-item"
                    key={item._key ?? `${item.role}-${item.organization}-${item.period}`}
                  >
                    <span className="experience-period">{item.period}</span>
                    <h4>{item.role}</h4>
                    <p className="experience-organization">{item.organization}</p>
                    <p>{item.description}</p>
                  </article>
                ))}
              </div>
            </section>
            <section className="career-panel">
              <h3>Fellowships & research visits</h3>
              <ul className="fellowship-list">
                {portfolio.fellowships.map((item) => (
                  <li key={item._key ?? item.name}>
                    <strong>{item.name}</strong>
                    <span>{item.organization}</span>
                    <small>{item.period}</small>
                  </li>
                ))}
              </ul>
            </section>
          </div>
          <div className="career-grid career-grid-secondary">
            <section className="career-panel">
              <h3>Courses taught</h3>
              <div className="courses-list">
                {portfolio.coursesTaught.map((course) => <span key={course}>{course}</span>)}
              </div>
            </section>
            <details className="career-panel training-panel">
              <summary>
                <span>Professional training</span>
                <small>{portfolio.trainings.length} courses and workshops</small>
              </summary>
              <ul className="training-list">
                {portfolio.trainings.map((training) => (
                  <li key={training._key ?? training.name}>
                    <strong>{training.name}</strong>
                    <span>{training.period}</span>
                  </li>
                ))}
              </ul>
            </details>
          </div>
        </section>
        )}

        {currentPage === "research" && (
        <section id="research" className="section-padding section-muted">
          <div className="section-wrap">
            <SectionHeading
              eyebrow="RESEARCH INTERESTS"
              title="Research domain I am working on"
              description="Research themes focused on dependable, adaptive, and intelligent engineered systems."
            />
            <div className="research-grid">
              {portfolio.research.map((item, index) => {
                const Icon = researchIcons[item.iconKey] || Cpu;
                return (
                  <article className="research-card" key={item._key ?? item.title}>
                    <div className="card-topline"><span className="card-index">0{index + 1}</span><span className="research-icon"><Icon size={22} /></span></div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <div className="tag-list">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
        )}

        {currentPage === "students" && portfolio.students.length > 0 && (
        <section id="students" className="section-wrap section-padding">
          <SectionHeading
            eyebrow="STUDENTS & MENTEES"
            title="Students and mentees"
            description="Student research, projects, and mentorship."
          />
          <div className="students-grid">
            {portfolio.students.map((student) => (
              <article
                className="student-card"
                key={student._key ?? `${student.name}-${student.projectTitle}`}
              >
                <div className="student-meta">
                  {student.status && <span className="student-status">{student.status}</span>}
                  {student.period && <span>{student.period}</span>}
                </div>
                <h3>{student.name}</h3>
                {student.program && <p className="student-program">{student.program}</p>}
                {student.projectTitle && <h4>{student.projectTitle}</h4>}
                {student.projectDescription && <p>{student.projectDescription}</p>}
                {student.profileUrl && (
                  <a
                    className="text-link"
                    href={student.profileUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View profile or project <ArrowUpRight size={15} />
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>
        )}

        {currentPage === "projects" && (
        <section id="projects" className="section-wrap section-padding">
          <SectionHeading
            eyebrow="PROJECTS & INITIATIVES"
            title="From research concepts to systems"
            description="Selected research, consulting, software, and capacity-building projects."
          />
          <div className="project-list">
            {portfolio.projects.map((project, index) => (
              <article className="project-row" key={project._key ?? project.name}>
                <div className="project-number">{String(index + 1).padStart(2, "0")}</div>
                <div className="project-main">
                  <div className="project-meta">
                    <span className="project-status">{project.status}</span>
                    {project.period && <span className="project-period">{project.period}</span>}
                  </div>
                  <h3>{project.name}</h3>
                  <h4>{project.subtitle}</h4>
                  <p>{project.description}</p>
                </div>
                <a href="#contact" className="project-link" aria-label={`Ask about ${project.name}`}><ArrowUpRight /></a>
              </article>
            ))}
          </div>
        </section>
        )}

        {currentPage === "publications" && (
        <section id="publications" className="section-padding section-muted">
          <div className="section-wrap publications-layout">
            <div>
              <SectionHeading
                eyebrow="PUBLICATIONS"
                title="Scholarly contributions"
                description="Selected publications in wireless networking, intelligent systems, and applied machine learning."
              />
            </div>
            <div className="publication-panel">
              <div className="publication-symbol"><FileText size={25} /></div>
              <div className="publication-list">
                {portfolio.publications.map((publication) => {
                  const doi = publication.doi?.replace(/^https?:\/\/doi\.org\//, "");
                  const publicationUrl = doi
                    ? `https://doi.org/${doi}`
                    : publication.citationId
                      ? `https://scholar.google.com/citations?view_op=view_citation&user=Q7aExH4AAAAJ&citation_for_view=Q7aExH4AAAAJ:${publication.citationId}`
                      : null;

                  return (
                  <article
                    className="publication-item"
                    key={publication._key ?? publication.citationId ?? publication.title}
                  >
                    <h3>
                      {publicationUrl ? (
                        <a href={publicationUrl} target="_blank" rel="noreferrer">
                          {publication.title} <ArrowUpRight size={15} />
                        </a>
                      ) : publication.title}
                    </h3>
                    <p>{publication.venue}</p>
                  </article>
                  );
                })}
              </div>
              <div className="publication-actions">
                {portfolio.profile.scholarProfileUrl && (
                  <a className="text-link" href={portfolio.profile.scholarProfileUrl} target="_blank" rel="noreferrer">
                    View Google Scholar profile <ArrowUpRight size={15} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>
        )}

        {currentPage === "contact" && (
        <section id="contact" className="section-wrap section-padding contact-section">
          <div className="contact-card">
            <div className="contact-copy">
              <p className="eyebrow eyebrow-light">CONTACT</p>
              <h2>Let’s connect around research and ideas.</h2>
              <p>For academic collaboration, research discussions, student projects, or professional inquiries, feel free to get in touch.</p>
            </div>
            <div className="contact-details">
              <a href={`mailto:${portfolio.profile.email}`} className="contact-email"><Mail size={19} /> {portfolio.profile.email} <ArrowUpRight size={17} /></a>
              <div className="contact-location"><MapPin size={17} /> {portfolio.profile.institution}<br />{portfolio.profile.location}</div>
              <div className="profile-links" aria-label="Professional profiles">
                {portfolio.profile.profileLinks.map(({ label, url }) => (
                  <a key={label} href={url} target="_blank" rel="noreferrer">
                    {label} <ArrowUpRight size={14} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
        )}
      </main>

      <footer className="site-footer section-wrap">
        <a href="#home" className="footer-brand"><span className="brand-mark">AN</span> {portfolio.profile.name}</a>
        <span>Academic website · {new Date().getFullYear()}</span>
        <a href="#home" className="back-top">Home ↑</a>
      </footer>
    </div>
  );
}

export default App;
