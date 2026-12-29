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
  cv: "Curriculum Vitae",
  experience: "Experience",
  research: "Research",
  students: "Students & mentees",
  projects: "Projects",
  publications: "Publications",
  contact: "Contact",
  activities: "Academic Activities",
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

function AcademicActivitySection({ title, items, emptyMessage }) {
  return (
    <section className="activity-section" aria-label={title}>
      <h3>{title}</h3>
      {items.length ? (
        <div className="activity-list">
          {items.map((item, index) => (
            <article className="activity-card" key={item._key ?? `${item.name}-${index}`}>
              <div className="activity-meta">
                {item.period && <span>{item.period}</span>}
                {item.status && <span className="student-status">{item.status}</span>}
              </div>
              <h4>{item.name}</h4>
              {(item.role || item.location) && (
                <p className="activity-context">
                  {[item.role, item.location].filter(Boolean).join(" · ")}
                </p>
              )}
              {item.details && <p>{item.details}</p>}
              {item.url && (
                <a className="text-link" href={item.url} target="_blank" rel="noreferrer">
                  More information <ArrowUpRight size={14} />
                </a>
              )}
            </article>
          ))}
        </div>
      ) : (
        <p className="empty-section">{emptyMessage}</p>
      )}
    </section>
  );
}

function getStudentResearch(portfolio) {
  return [
    ["B.Sc. students", portfolio.bscStudents],
    ["M.Sc. students", portfolio.mscAdvisees],
    ["Ph.D. students", portfolio.phdStudents],
    ["Other students and mentees", portfolio.students],
  ].flatMap(([group, students]) =>
    students
      .filter((student) => student.researchArea || student.projectTitle)
      .map((student) => ({ ...student, group })),
  );
}

function getProjectDisplay(item) {
  const hasUnspecifiedDate = /dates? not specified in CV/i.test(item.period ?? "");
  return {
    period: hasUnspecifiedDate ? "" : item.period,
    status: hasUnspecifiedDate ? "Initiatives" : item.status,
  };
}

function StudentResearchSection({ students, linkTo, linkLabel, title = "Student research domains" }) {
  if (!students.length) {
    return null;
  }

  return (
    <section className="student-research" aria-label="Student research">
      <div className="student-research-heading">
        <div>
          <p className="eyebrow">STUDENT RESEARCH</p>
          <h3>{title}</h3>
        </div>
        <a className="text-link" href={linkTo}>
          {linkLabel}
          <ArrowUpRight size={15} />
        </a>
      </div>
      <div className="student-research-grid">
        {students.map((student) => (
          <article
            className="student-research-card"
            key={student._key ?? `${student.group}-${student.name}`}
          >
            <p className="student-research-group">{student.group}</p>
            <h4>
              <a href={linkTo}>{student.researchArea || student.projectTitle}</a>
            </h4>
            <p className="student-research-name">{student.name}</p>
            {student.projectTitle && student.researchArea && (
              <h5>{student.projectTitle}</h5>
            )}
            {student.projectDescription && <p>{student.projectDescription}</p>}
            <a className="text-link" href="#students">
              Student details <ArrowUpRight size={14} />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(getPageFromHash);
  const [portfolio, setPortfolio] = useState(defaultPortfolio);
  const [contentError, setContentError] = useState("");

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
    ["CV", "cv"],
    ["Experience", "experience"],
    ["Research", "research"],
    ["Students", "students"],
    ["Academic Activities", "activities"],
    ["Projects", "projects"],
    ["Publications", "publications"],
  ];
  const homeMenuItems = [
    ["About", "about", "Biography, education, and recognition."],
    ["CV", "cv", "Read my academic curriculum vitae."],
    ["Experience", "experience", "Academic roles, fellowships, and teaching."],
    ["Research", "research", "Research areas and interests."],
    ["Students", "students", "M.Sc. students, Ph.D. students, and mentees."],
    ["Academic Activities", "activities", "Conferences, submissions, and forums."],
    ["Projects", "projects", "Research, software, and initiatives."],
    ["Publications", "publications", "Selected scholarly contributions."],
    ["Contact", "contact", "Contact details and professional profiles."],
  ];
  const studentResearch = getStudentResearch(portfolio);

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
        {currentPage === "home" && (
          <>
        <section id="home" className="hero section-wrap">
          <div className="hero-inner">
            <div className="hero-copy">
              <div className="availability"><span /> {portfolio.profile.availability}</div>
              <h1>{portfolio.profile.heroHeadline} <span>{portfolio.profile.heroHighlight}</span></h1>
              <p className="hero-intro">{portfolio.profile.heroIntroduction}</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#research">
                  Explore my research <ArrowUpRight size={17} />
                </a>
                <a className="button button-secondary" href="#cv">
                  View academic CV <ArrowUpRight size={17} />
                </a>
              </div>
              <div className="hero-meta">
                <span><MapPin size={15} /> {portfolio.profile.location}</span>
                <span><GraduationCap size={16} /> PhD in Computer Engineering</span>
              </div>
            </div>
            <div className="hero-portrait">
              <img src={portfolio.profile.portraitUrl} alt={portfolio.profile.portraitAlt} />
              <div className="portrait-caption">
                <strong>{portfolio.profile.name}</strong>
                <span>{portfolio.profile.title}</span>
              </div>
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

        {currentPage === "cv" && (
        <section id="cv" className="cv-page section-wrap section-padding">
          <header className="cv-header">
            <div>
              <p className="eyebrow">CURRICULUM VITAE</p>
              <h1>{portfolio.profile.name}</h1>
              <p className="cv-title">{portfolio.profile.title}</p>
              <p className="cv-affiliation">
                {[portfolio.profile.institution, portfolio.profile.postdoctoralInstitution]
                  .filter(Boolean)
                  .join(" | ")}
              </p>
            </div>
            <div className="cv-contact">
              <a href={`mailto:${portfolio.profile.email}`}>{portfolio.profile.email}</a>
              <span>{portfolio.profile.location}</span>
            </div>
          </header>

          <div className="cv-content">
            <section className="cv-section" aria-labelledby="cv-profile-heading">
              <h2 id="cv-profile-heading">Professional profile</h2>
              <p className="cv-lead">{portfolio.profile.aboutLead}</p>
              {portfolio.profile.aboutParagraphs.map((paragraph, index) => (
                <p key={`${index}-${paragraph}`}>{paragraph}</p>
              ))}
            </section>

            <section className="cv-section" aria-labelledby="cv-education-heading">
              <h2 id="cv-education-heading">Education</h2>
              <ol className="cv-entry-list">
                {portfolio.education.map((item) => (
                  <li className="cv-entry" key={item._key ?? item.degree}>
                    <span className="cv-date">{item.period}</span>
                    <div className="cv-entry-content">
                      <h3>{item.degree}</h3>
                      <p>{item.institution}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section className="cv-section" aria-labelledby="cv-experience-heading">
              <h2 id="cv-experience-heading">Academic and professional experience</h2>
              <ol className="cv-entry-list">
                {portfolio.experience.map((item) => (
                  <li
                    className="cv-entry"
                    key={item._key ?? `${item.role}-${item.organization}-${item.period}`}
                  >
                    <span className="cv-date">{item.period}</span>
                    <div className="cv-entry-content">
                      <h3>{item.role}</h3>
                      <p className="cv-entry-subtitle">{item.organization}</p>
                      <p>{item.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section className="cv-section" aria-labelledby="cv-fellowships-heading">
              <h2 id="cv-fellowships-heading">Fellowships and research visits</h2>
              <ol className="cv-entry-list">
                {portfolio.fellowships.map((item) => (
                  <li className="cv-entry" key={item._key ?? item.name}>
                    <span className="cv-date">{item.period}</span>
                    <div className="cv-entry-content">
                      <h3>{item.name}</h3>
                      <p>{item.organization}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section className="cv-section" aria-labelledby="cv-research-heading">
              <h2 id="cv-research-heading">Research areas</h2>
              <div className="cv-research-list">
                {portfolio.research.map((item) => (
                  <article className="cv-research-item" key={item._key ?? item.title}>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    {item.tags?.length > 0 && (
                      <p className="cv-keywords">Focus: {item.tags.join(", ")}</p>
                    )}
                  </article>
                ))}
              </div>
            </section>

            <section className="cv-section" aria-labelledby="cv-projects-heading">
              <h2 id="cv-projects-heading">Selected projects and initiatives</h2>
              <ol className="cv-entry-list">
                {portfolio.projects.map((item) => {
                  const { period, status } = getProjectDisplay(item);
                  return (
                    <li className="cv-entry" key={item._key ?? item.name}>
                      <span className="cv-date">{period || status}</span>
                      <div className="cv-entry-content">
                        <h3>{item.name}</h3>
                        {item.subtitle && <p className="cv-entry-subtitle">{item.subtitle}</p>}
                        <p>{item.description}</p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </section>

            <section className="cv-section" aria-labelledby="cv-publications-heading">
              <h2 id="cv-publications-heading">Selected publications</h2>
              <ol className="cv-publications">
                {portfolio.publications.map((item) => {
                  const doi = item.doi?.replace(/^https?:\/\/doi\.org\//, "");
                  const publicationUrl = doi
                    ? `https://doi.org/${doi}`
                    : item.citationId
                      ? `https://scholar.google.com/citations?view_op=view_citation&user=Q7aExH4AAAAJ&citation_for_view=Q7aExH4AAAAJ:${item.citationId}`
                      : null;

                  return (
                    <li key={item._key ?? item.citationId ?? item.title}>
                      {publicationUrl ? (
                        <a href={publicationUrl} target="_blank" rel="noreferrer">
                          {item.title} <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                      ) : (
                        item.title
                      )}
                      <span>{item.venue}</span>
                    </li>
                  );
                })}
              </ol>
            </section>

            <section className="cv-section" aria-labelledby="cv-teaching-heading">
              <h2 id="cv-teaching-heading">Teaching</h2>
              <h3 className="cv-subheading">Courses taught</h3>
              <ul className="cv-course-list">
                {portfolio.coursesTaught.map((course) => <li key={course}>{course}</li>)}
              </ul>
            </section>

            <section className="cv-section" aria-labelledby="cv-training-heading">
              <h2 id="cv-training-heading">Professional training and workshops</h2>
              <ul className="cv-training-list">
                {portfolio.trainings.map((item) => (
                  <li key={item._key ?? item.name}>
                    <span>{item.period}</span>
                    <strong>{item.name}</strong>
                  </li>
                ))}
              </ul>
            </section>

            {portfolio.credlyBadges.length > 0 && (
              <section className="cv-section" aria-labelledby="cv-credly-heading">
                <h2 id="cv-credly-heading">Verified certificates and badges</h2>
                <ol className="cv-entry-list">
                  {portfolio.credlyBadges.map((badge) => (
                    <li className="cv-entry" key={badge._key ?? badge.url}>
                      <span className="cv-date">{badge.issuedOn}</span>
                      <div className="cv-entry-content">
                        <h3>{badge.name}</h3>
                        {badge.issuer && <p className="cv-entry-subtitle">{badge.issuer}</p>}
                        <a href={badge.url} target="_blank" rel="noreferrer">
                          Verify badge on Credly <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {portfolio.awards.length > 0 && (
              <section className="cv-section" aria-labelledby="cv-awards-heading">
                <h2 id="cv-awards-heading">Awards and recognition</h2>
                <ol className="cv-entry-list">
                  {portfolio.awards.map((award) => (
                    <li className="cv-entry" key={award._key ?? `${award.title}-${award.period}`}>
                      <span className="cv-date">{award.period}</span>
                      <div className="cv-entry-content">
                        <h3>{award.title}</h3>
                        {award.issuer && <p className="cv-entry-subtitle">{award.issuer}</p>}
                        {award.description && <p>{award.description}</p>}
                        {award.url && (
                          <a href={award.url} target="_blank" rel="noreferrer">
                            Verify recognition <ArrowUpRight size={14} aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {(portfolio.mscAdvisees.length > 0 ||
              portfolio.phdStudents.length > 0 ||
              portfolio.bscStudents.length > 0 ||
              portfolio.students.length > 0) && (
              <section className="cv-section" aria-labelledby="cv-students-heading">
                <h2 id="cv-students-heading">Students and advisees</h2>
                {[
                  ["B.Sc. students", portfolio.bscStudents],
                  ["M.Sc. students", portfolio.mscAdvisees],
                  ["Ph.D. students", portfolio.phdStudents],
                  ["Other students and mentees", portfolio.students],
                ].filter(([, items]) => items.length > 0).map(([group, items]) => (
                  <div className="cv-student-group" key={group}>
                    <h3 className="cv-subheading">{group}</h3>
                    <ol className="cv-entry-list">
                      {items.map((item) => (
                        <li
                          className="cv-entry"
                          key={item._key ?? `${item.name}-${item.projectTitle}`}
                        >
                          <span className="cv-date">{item.period || item.status}</span>
                          <div className="cv-entry-content">
                            <h3>{item.name}</h3>
                            {item.program && <p className="cv-entry-subtitle">{item.program}</p>}
                            {item.researchArea && <p>Research area: {item.researchArea}</p>}
                            {item.projectTitle && <p><strong>{item.projectTitle}</strong></p>}
                            {item.projectDescription && <p>{item.projectDescription}</p>}
                            {item.profileUrl && (
                              <a href={item.profileUrl} target="_blank" rel="noreferrer">
                                Profile or project link <ArrowUpRight size={14} aria-hidden="true" />
                              </a>
                            )}
                            {item.proposalUrl && (
                              <a href={item.proposalUrl} target="_blank" rel="noreferrer">
                                Read research proposal <ArrowUpRight size={14} aria-hidden="true" />
                              </a>
                            )}
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>
                ))}
              </section>
            )}

            <section className="cv-section" aria-labelledby="cv-profiles-heading">
              <h2 id="cv-profiles-heading">Professional profiles</h2>
              <ul className="cv-profile-list">
                {portfolio.profile.profileLinks.map(({ label, url }) => (
                  <li key={label}>
                    <a href={url} target="_blank" rel="noreferrer">{label}</a>
                  </li>
                ))}
                {portfolio.profile.scholarProfileUrl && (
                  <li>
                    <a href={portfolio.profile.scholarProfileUrl} target="_blank" rel="noreferrer">
                      Google Scholar
                    </a>
                  </li>
                )}
              </ul>
            </section>
          </div>
        </section>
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
              title="Research domains"
              description="Core themes in dependable, adaptive, and intelligent systems, connected to student research projects across undergraduate and graduate programs."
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
            <StudentResearchSection
              students={studentResearch}
              linkTo="#projects"
              linkLabel="Explore projects"
            />
          </div>
        </section>
        )}

        {currentPage === "students" && (
        <section id="students" className="section-wrap section-padding">
          <SectionHeading
            eyebrow="STUDENT SUPERVISION"
            title="Students and advisees"
            description="Student research projects and graduate advisees across undergraduate and graduate programs."
          />
          <div className="student-groups">
            {[
              ["B.Sc. students", portfolio.bscStudents, "B.Sc. student project details can be added in the content editor."],
              ["M.Sc. students", portfolio.mscAdvisees, "M.Sc. student details can be added in the content editor."],
              ["Ph.D. students", portfolio.phdStudents, "Ph.D. student details can be added in the content editor."],
              ["Other students and mentees", portfolio.students, "Additional mentees can be added in the content editor."],
            ].map(([title, students, emptyMessage]) => (
              <section className="student-group" key={title} aria-label={title}>
                <h3>{title}</h3>
                {students.length ? (
                  <div className="students-grid">
                    {students.map((student) => (
                      <article
                        className="student-card"
                        key={student._key ?? `${student.name}-${student.projectTitle}`}
                      >
                        <div className="student-meta">
                          {student.status && <span className="student-status">{student.status}</span>}
                          {student.period && <span>{student.period}</span>}
                        </div>
                        <h4>{student.name}</h4>
                        {student.program && <p className="student-program">{student.program}</p>}
                        {student.researchArea && (
                          <p>
                            Research area: <a href="#research">{student.researchArea}</a>
                          </p>
                        )}
                        {student.projectTitle && <h5>{student.projectTitle}</h5>}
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
                        {student.proposalUrl && (
                          <a
                            className="text-link"
                            href={student.proposalUrl}
                            target="_blank"
                            rel="noreferrer"
                          >
                            Read research proposal <ArrowUpRight size={15} />
                          </a>
                        )}
                      </article>
                    ))}
                  </div>
                ) : (
                  <p className="empty-section">{emptyMessage}</p>
                )}
              </section>
            ))}
          </div>
        </section>
        )}

        {currentPage === "activities" && (
        <section id="activities" className="section-wrap section-padding">
          <SectionHeading
            eyebrow="ACADEMIC ENGAGEMENT"
            title="Conferences, submissions & forums"
            description="A record of conference participation, scholarly abstracts and submissions, and academic or professional forum contributions."
          />
          <div className="academic-activities">
            <AcademicActivitySection
              title="Conference participation"
              items={portfolio.conferenceParticipation}
              emptyMessage="Conference presentations and participation can be added in the content editor."
            />
            <AcademicActivitySection
              title="Submissions"
              items={portfolio.submissions}
              emptyMessage="Add journal or conference submissions, including their current status."
            />
            <AcademicActivitySection
              title="Forum participation"
              items={portfolio.forumParticipation}
              emptyMessage="Add academic, policy, and professional forum participation here."
            />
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
          <StudentResearchSection
            students={studentResearch}
            linkTo="#research"
            linkLabel="Explore research domains"
            title="Student research projects"
          />
          <div className="project-list">
            {portfolio.projects.map((project, index) => {
              const { period, status } = getProjectDisplay(project);
              return (
                <article className="project-row" key={project._key ?? project.name}>
                  <div className="project-number">{String(index + 1).padStart(2, "0")}</div>
                  <div className="project-main">
                    <div className="project-meta">
                      <span className="project-status">{status}</span>
                      {period && <span className="project-period">{period}</span>}
                    </div>
                    <h3>{project.name}</h3>
                    <h4>{project.subtitle}</h4>
                    <p>{project.description}</p>
                  </div>
                  <a
                    href={project.url || "#contact"}
                    className="project-link"
                    aria-label={project.url ? `Open ${project.name}` : `Ask about ${project.name}`}
                    target={project.url ? "_blank" : undefined}
                    rel={project.url ? "noreferrer" : undefined}
                  >
                    <ArrowUpRight />
                  </a>
                </article>
              );
            })}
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
