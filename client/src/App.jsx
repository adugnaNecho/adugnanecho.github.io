import { useState } from "react";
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

const profile = {
  name: "Adugna Necho Mulatu",
  title: "Assistant Professor in Computer Engineering",
  institution: "Bahir Dar University",
  postdoctoralInstitution: "Indian Institute of Science (IISc), Bengaluru",
  location: "Bahir Dar, Ethiopia",
  email: "adugna.necho@bdu.edu.et",
};

const profileLinks = [
  ["Bahir Dar University profile", "https://www.bdu.edu.et/fece/node/199"],
  ["IISc lab profile", "https://labs.dese.iisc.ac.in/zenlab/people/adugna-necho-mulatu/"],
  ["ORCID", "https://orcid.org/0000-0001-6466-9027"],
  ["LinkedIn", "https://www.linkedin.com/in/adugna-necho"],
  ["BDU research profile", "https://rpms.bdu.edu.et/profile/1032"],
];

const education = [
  {
    period: "2021–2026",
    degree: "PhD in Computer Engineering",
    institution: "Bahir Dar University",
  },
  {
    period: "2014–2018",
    degree: "MSc in Computer Engineering",
    institution: "Mekelle University",
  },
  {
    period: "2008–2013",
    degree: "BSc in Information Technology",
    institution: "Adama Science and Technology University",
  },
];

const award = {
  title: "Best Paper Award · ICAST 2025",
  description: "CATCH: Conflict-Aware TSCH Scheduler for Industrial IoT",
};

const experience = [
  {
    role: "Computer Engineering faculty",
    organization: "Bahir Dar University",
    period: "August 2013–present",
    description:
      "Assistant Lecturer (2013–2018), Lecturer (since 2018), and Assistant Professor (since April 2026). Also served as program chair, research group leader, and Cisco instructor.",
  },
  {
    role: "President",
    organization: "Internet Society Ethiopia Chapter",
    period: "January 2020–February 2023",
    description:
      "Led chapter activities and contributed to internet development assessments, community networks, and national internet governance initiatives.",
  },
  {
    role: "Bahir Dar Office Coordinator",
    organization: "Tana Haik Alumni Network",
    period: "July 2022–March 2024",
    description:
      "Coordinated student scholarship support and school infrastructure initiatives with alumni and community partners.",
  },
];

const fellowships = [
  {
    name: "Institutional Postdoctoral Fellowship",
    organization: "Indian Institute of Science (IISc), Bengaluru",
    period: "Since June 2026",
  },
  {
    name: "Short-term Research Visit",
    organization: "Indian Institute of Science (IISc), Bengaluru",
    period: "March 2024–February 2025",
  },
  {
    name: "Training and Research in Italian Laboratories (TRIL) Fellowship",
    organization: "ICTP, Trieste, Italy",
    period: "April–August 2021",
  },
  {
    name: "European Summer School on Internet Governance (EuroSSIG)",
    organization: "Meissen, Germany",
    period: "August 2021",
  },
  {
    name: "IETF 127 Fellowship",
    organization: "IETF / IRTF",
    period: "One week · San Francisco",
  },
];

const trainings = [
  { name: "DevNet Associate Instructor Training", period: "2026–2027" },
  { name: "CCNP Enterprise: Advanced Routing (v9) Instructor Training", period: "Summer 2026" },
  { name: "CCNP Enterprise: Core Networking Instructor Training", period: "June 2026" },
  { name: "CyberOps Associate Instructor Training", period: "July 2026" },
  { name: "Entrepreneurship Training Workshop", period: "December 2025" },
  { name: "Research and Grant Writing", period: "1 week · Bahir Dar University" },
  { name: "African Regional Workshop on SciTinyML", period: "April 2022" },
  { name: "Google IT Support Professional Certificate", period: "April 2021" },
  { name: "School for Internet Governance", period: "May 2021" },
  { name: "Internet Society Foundation Grant Application and Project Implementation", period: "May 2021" },
  { name: "Internet Way of Networking: Protecting What Makes the Internet Work for Everyone", period: "June 2021" },
  { name: "Cisco CCNA Instructor Training", period: "February 2021" },
  { name: "Building Wireless Community Networks", period: "November–December 2019" },
  { name: "Introduction to Network Operations: Unix/Linux, Networking and DNS", period: "April–May 2019" },
  { name: "Introduction to Machine Learning", period: "September 2019" },
  { name: "Programming for Everybody (Python)", period: "April 2021" },
];

const coursesTaught = [
  "Introduction to Computer and Programming",
  "C++",
  "Artificial Intelligence",
  "Algorithms Design and Analysis",
  "Computer Simulation and Modelling",
  "Compiler Design",
  "Introduction to Distributed Systems",
  "Programming Languages",
  "CCNA v7.02",
  "CyberOps Associate",
  "CCNP Enterprise: Core Networking (v9)",
  "CCNP Enterprise: Advanced Routing (v9)",
  "DevNet Associate",
];

const research = [
  {
    icon: Radio,
    title: "Deterministic Wireless Networking",
    description:
      "Reliable, low-latency communication for Industrial IoT, with a focus on IEEE 802.15.4 TSCH, scheduling, channel adaptation, and time-critical traffic.",
    tags: ["TSCH", "IIoT", "Reliability"],
  },
  {
    icon: Network,
    title: "Adaptive Scheduling & Multi-Radio Systems",
    description:
      "Designing adaptive schedulers and multi-radio gateway architectures to improve network scalability, packet delivery, and end-to-end performance.",
    tags: ["Scheduling", "Multi-radio", "Gateway design"],
  },
  {
    icon: BrainCircuit,
    title: "AI, Machine Learning & TinyML",
    description:
      "Applying learning-based methods—including bandits and edge intelligence—to channel-quality estimation, wireless adaptation, and intelligent systems.",
    tags: ["Machine learning", "TinyML", "Edge AI"],
  },
  {
    icon: Cpu,
    title: "IoT Systems & Embedded Engineering",
    description:
      "Simulation-driven and hardware-oriented research across embedded platforms, sensor networks, and intelligent cyber-physical systems.",
    tags: ["Embedded systems", "IoT", "Experimentation"],
  },
];

const projects = [
  {
    name: "DACSIV-TSCH",
    subtitle: "Dynamic Adaptive Channel Selection",
    description:
      "A learning-based channel adaptation approach using dynamic Thompson sampling to learn channel conditions and support dependable TSCH communication.",
    status: "Research",
  },
  {
    name: "MiRA-TSCH",
    subtitle: "Multi-Radio Aware TSCH",
    description:
      "A multi-radio gateway and scheduling research direction focused on improving reliability and performance in industrial wireless networks.",
    status: "Research",
  },
  {
    name: "IoT & Intelligent Technology Center",
    subtitle: "Research, prototyping, and capacity building",
    description:
      "Supporting IoT system development, intelligent technology experimentation, engineering training, and collaborative innovation.",
    status: "Institutional",
  },
];

const publications = [
  {
    title:
      "MoC-TSCH: multi-objective MILP-based TSCH mobility optimization for network coverage and connectivity in IIoT",
    venue: "Scientific Reports · 2026",
    citationId: "W7OEmFMy1HYC",
    doi: "10.1038/s41598-026-45560-8",
  },
  {
    title: "DTS-TSCH: adaptive Thompson sampling for channel estimation in TSCH networks for IIoT",
    venue: "Scientific African · 2025",
    citationId: "Tyk-4Ss8FVUC",
    doi: "10.1016/j.sciaf.2025.e02798",
  },
  {
    title: "MTSCH: MILP-Based Mobility-Aware TSCH Networks for IIoT",
    venue: "ICT4DA · 2025 · pp. 94–99",
    citationId: "Y0pCki6q_DkC",
    doi: "10.1109/ICT4DA67218.2025.11282597",
  },
  {
    title: "Prediction of Teff Yield Using a Machine Learning Approach",
    venue: "10th EAI International Conference on Artificial Intelligence and Digitalization for Sustainable Development · 2023",
    citationId: "UeHWp8X0CEIC",
  },
  {
    title:
      "CFSBFDroid: Android Malware Detection Using CFS+ Best First Search-Based Feature Selection",
    venue: "Mobile Information Systems · 2022 · Article 6425583",
    citationId: "9yKSN-GCB0IC",
  },
  {
    title:
      "Real time automation of agriculture land, by automatically detecting plant leaf diseases and auto medicine",
    venue: "32nd International Conference on Advanced Information Networking and Applications Workshops · 2018",
    citationId: "u5HHmVD_uO8C",
  },
  {
    title: "Plant leaf diseases detection and auto-medicine",
    venue: "Internet of Things · 2018 · pp. 67–73",
    citationId: "u-x6o8ySG0sC",
  },
];

const scholarProfileUrl =
  "https://scholar.google.com/citations?user=Q7aExH4AAAAJ&hl=en";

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
  const navItems = [
    ["About", "#about"],
    ["Experience", "#experience"],
    ["Research", "#research"],
    ["Projects", "#projects"],
    ["Publications", "#publications"],
    ["Contact", "#contact"],
  ];

  return (
    <div className="site-shell">
      <header className="site-header">
        <a href="#home" className="brand" aria-label="Home">
          <span className="brand-mark">AN</span>
          <span className="brand-name">Adugna Necho Mulatu</span>
        </a>
        <nav
          id="primary-navigation"
          className={`nav-links ${menuOpen ? "nav-open" : ""}`}
          aria-label="Primary navigation"
        >
          {navItems.map(([label, href]) => (
            <a key={label} href={href} onClick={() => setMenuOpen(false)}>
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
        <section id="home" className="hero section-wrap">
          <div className="hero-copy">
            <div className="availability"><span /> Academic researcher · Educator · Engineer</div>
            <h1>Engineering dependable systems for a <span>connected world.</span></h1>
            <p className="hero-intro">
              I am {profile.name}, an {profile.title.toLowerCase()} at {profile.institution}
              {" "}and an institutional postdoctoral fellow at {profile.postdoctoralInstitution}.
              My work explores dependable wireless networks, Industrial IoT, adaptive
              communication, and intelligent embedded systems.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#research">
                Explore my research <ArrowUpRight size={17} />
              </a>
              <a className="button button-secondary" href="#contact">
                Contact me <Mail size={17} />
              </a>
            </div>
            <div className="hero-meta">
              <span><MapPin size={15} /> {profile.location}</span>
              <span><GraduationCap size={16} /> PhD in Computer Engineering</span>
            </div>
          </div>

          <div className="hero-visual">
            <img
              className="hero-portrait"
              src="/adu-pic.jpg"
              alt="Portrait of Adugna Necho Mulatu"
            />
            <div className="portrait-caption">
              <span>Assistant Professor · Bahir Dar University</span>
              <strong>Researching dependable wireless systems</strong>
            </div>
          </div>
        </section>

        <section className="credentials-strip">
          <div className="section-wrap credentials-inner">
            <div><span className="credential-label">CURRENT APPOINTMENTS</span><strong>Bahir Dar University · IISc</strong></div>
            <div><span className="credential-label">DISCIPLINE</span><strong>Computer Engineering</strong></div>
            <div><span className="credential-label">RESEARCH DOMAIN</span><strong>Wireless & Intelligent Systems</strong></div>
          </div>
        </section>

        <section id="about" className="section-wrap section-padding about-section">
          <div className="about-left">
            <SectionHeading eyebrow="ABOUT" title="Research grounded in engineering." />
          </div>
          <div className="about-content">
            <p className="about-lead">
              I am an Assistant Professor in Computer Engineering at Bahir Dar University
              and an Institutional Postdoctoral Fellow at IISc.
            </p>
            <p>
              Since 2013, I have contributed to teaching and research at Bahir Dar University,
              including academic leadership and curriculum development across BSc, MSc, and
              PhD programs. My teaching spans programming, artificial intelligence, networks,
              distributed systems, and IoT.
            </p>
            <p>
              My research combines dependable wireless communication, Industrial IoT, and
              intelligent embedded systems, with an emphasis on practical evaluation and
              real-world engineering.
            </p>
            <div className="recognition-note">
              <strong>{award.title}</strong>
              <span>{award.description}</span>
            </div>
            <div className="education-block">
              <h3>Education</h3>
              <ul className="education-list">
                {education.map((item) => (
                  <li key={item.degree}>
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
                {experience.map((item) => (
                  <article className="experience-item" key={item.organization}>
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
                {fellowships.map((item) => (
                  <li key={item.name}>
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
                {coursesTaught.map((course) => <span key={course}>{course}</span>)}
              </div>
            </section>
            <details className="career-panel training-panel">
              <summary>
                <span>Professional training</span>
                <small>{trainings.length} courses and workshops</small>
              </summary>
              <ul className="training-list">
                {trainings.map((training) => (
                  <li key={training.name}>
                    <strong>{training.name}</strong>
                    <span>{training.period}</span>
                  </li>
                ))}
              </ul>
            </details>
          </div>
        </section>

        <section id="research" className="section-padding section-muted">
          <div className="section-wrap">
            <SectionHeading
              eyebrow="RESEARCH INTERESTS"
              title="Areas I explore"
              description="Research themes focused on dependable, adaptive, and intelligent engineered systems."
            />
            <div className="research-grid">
              {research.map((item, index) => {
                const Icon = item.icon;
                return (
                  <article className="research-card" key={item.title}>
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

        <section id="projects" className="section-wrap section-padding">
          <SectionHeading
            eyebrow="PROJECTS & INITIATIVES"
            title="From research concepts to systems"
            description="Selected research directions and initiatives. Project details can be expanded as outcomes and artifacts are published."
          />
          <div className="project-list">
            {projects.map((project, index) => (
              <article className="project-row" key={project.name}>
                <div className="project-number">0{index + 1}</div>
                <div className="project-main">
                  <span className="project-status">{project.status}</span>
                  <h3>{project.name}</h3>
                  <h4>{project.subtitle}</h4>
                  <p>{project.description}</p>
                </div>
                <a href="#contact" className="project-link" aria-label={`Ask about ${project.name}`}><ArrowUpRight /></a>
              </article>
            ))}
          </div>
        </section>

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
                {publications.map((publication) => (
                  <article className="publication-item" key={publication.citationId}>
                    <h3>
                      <a
                        href={
                          publication.doi
                            ? `https://doi.org/${publication.doi}`
                            : `https://scholar.google.com/citations?view_op=view_citation&user=Q7aExH4AAAAJ&citation_for_view=Q7aExH4AAAAJ:${publication.citationId}`
                        }
                        target="_blank"
                        rel="noreferrer"
                      >
                        {publication.title} <ArrowUpRight size={15} />
                      </a>
                    </h3>
                    <p>{publication.venue}</p>
                  </article>
                ))}
              </div>
              <div className="publication-actions">
                <a className="text-link" href={scholarProfileUrl} target="_blank" rel="noreferrer">
                  View Google Scholar profile <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="section-wrap section-padding contact-section">
          <div className="contact-card">
            <div className="contact-copy">
              <p className="eyebrow eyebrow-light">CONTACT</p>
              <h2>Let’s connect around research and ideas.</h2>
              <p>For academic collaboration, research discussions, student projects, or professional inquiries, feel free to get in touch.</p>
            </div>
            <div className="contact-details">
              <a href={`mailto:${profile.email}`} className="contact-email"><Mail size={19} /> {profile.email} <ArrowUpRight size={17} /></a>
              <div className="contact-location"><MapPin size={17} /> {profile.institution}<br />{profile.location}</div>
              <div className="profile-links" aria-label="Professional profiles">
                {profileLinks.map(([label, url]) => (
                  <a key={label} href={url} target="_blank" rel="noreferrer">
                    {label} <ArrowUpRight size={14} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a href="#home" className="footer-brand"><span className="brand-mark">AN</span> Adugna Necho Mulatu</a>
        <span>Academic website · {new Date().getFullYear()}</span>
        <a href="#home" className="back-top">Back to top ↑</a>
      </footer>
    </div>
  );
}

export default App;
