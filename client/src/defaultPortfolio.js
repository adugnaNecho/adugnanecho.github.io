const defaultPortfolio = {
  profile: {
    name: "Adugna Necho Mulatu",
    title: "Assistant Professor in Computer Engineering",
    institution: "Bahir Dar University",
    postdoctoralInstitution: "Indian Institute of Science (IISc), Bengaluru",
    location: "Bahir Dar, Ethiopia",
    email: "adugna.necho@bdu.edu.et",
    portraitUrl: "/adu-pic.jpg",
    portraitAlt: "Portrait of Adugna Necho Mulatu",
    availability: "Academic researcher · Educator · Engineer",
    heroHeadline: "Research in",
    heroHighlight:
      "Embedded Systems, IoT/IIoT, Embedded and Edge AI, and emerging Physical AI.",
    heroIntroduction:
      "I am Adugna Necho Mulatu, an Assistant Professor in Computer Engineering at Bahir Dar University and an institutional postdoctoral fellow at the Indian Institute of Science (IISc), Bengaluru. My work explores dependable wireless networks, Industrial IoT, adaptive communication, and intelligent embedded systems.",
    aboutLead:
      "I am an Assistant Professor in Computer Engineering at Bahir Dar University and an Institutional Postdoctoral Fellow at IISc.",
    aboutParagraphs: [
      "Since 2013, I have contributed to teaching and research at Bahir Dar University, including academic leadership and curriculum development across BSc, MSc, and PhD programs. My teaching spans programming, artificial intelligence, networks, distributed systems, and IoT.",
      "My research combines dependable wireless communication, Industrial IoT, and intelligent embedded systems, with an emphasis on practical evaluation and real-world engineering.",
    ],
    heroCaption: "Assistant Professor · Bahir Dar University",
    heroCaptionDetail: "Researching dependable wireless systems",
    credentialInstitution:
      "Bahir Dar University, Bahir Dar, Ethiopia · Indian Institute of Science (IISc), Bangalore, India",
    credentialDiscipline: "Computer Engineering",
    credentialResearchDomain: "Wireless & Intelligent Systems",
    profileLinks: [
      ["Bahir Dar University profile", "https://www.bdu.edu.et/fece/node/199"],
      ["IISc lab profile", "https://labs.dese.iisc.ac.in/zenlab/people/adugna-necho-mulatu/"],
      ["ORCID", "https://orcid.org/0000-0001-6466-9027"],
      ["LinkedIn", "https://www.linkedin.com/in/adugna-necho"],
      ["BDU research profile", "https://rpms.bdu.edu.et/profile/1032"],
    ].map(([label, url]) => ({ label, url })),
    scholarProfileUrl:
      "https://scholar.google.com/citations?user=Q7aExH4AAAAJ&hl=en",
  },
  award: {
    title: "Best Paper Award · ICAST 2025",
    description: "CATCH: Conflict-Aware TSCH Scheduler for Industrial IoT",
  },
  education: [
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
      degree: "BSc in Computer Engineering",
      institution: "Adama Science and Technology University",
    },
  ],
  experience: [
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
  ],
  fellowships: [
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
  ],
  trainings: [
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
  ],
  coursesTaught: [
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
  ],
  research: [
    {
      iconKey: "radio",
      title: "Deterministic Wireless Networking",
      description:
        "Reliable, low-latency communication for Industrial IoT, with a focus on IEEE 802.15.4 TSCH, scheduling, channel adaptation, and time-critical traffic.",
      tags: ["TSCH", "IIoT", "Reliability"],
    },
    {
      iconKey: "network",
      title: "Adaptive Scheduling & Multi-Radio Systems",
      description:
        "Designing adaptive schedulers and multi-radio gateway architectures to improve network scalability, packet delivery, and end-to-end performance.",
      tags: ["Scheduling", "Multi-radio", "Gateway design"],
    },
    {
      iconKey: "brainCircuit",
      title: "AI, Machine Learning & TinyML",
      description:
        "Applying learning-based methods—including bandits and edge intelligence—to channel-quality estimation, wireless adaptation, and intelligent systems.",
      tags: ["Machine learning", "TinyML", "Edge AI"],
    },
    {
      iconKey: "cpu",
      title: "IoT Systems & Embedded Engineering",
      description:
        "Simulation-driven and hardware-oriented research across embedded platforms, sensor networks, and intelligent cyber-physical systems.",
      tags: ["Embedded systems", "IoT", "Experimentation"],
    },
  ],
  students: [],
  projects: [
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
    {
      name: "Smart Classroom Development Consultancy",
      subtitle: "Bahir Dar City Education Office · Tana Haik and Facilo Schools",
      description:
        "Consulting with the Bahir Dar City Education Office, Tana Haik, and Facilo Schools to support smart classroom development.",
      period: "Ongoing · dates not specified in CV",
      status: "Consultancy",
    },
    {
      name: "Bahir Dar City Smart City Initiative Proposal",
      subtitle: "MSc and PhD program components",
      description:
        "Developed a proposal to support the Bahir Dar City Smart City initiative, including MSc and PhD program components. The proposal is pending due to lack of funding.",
      period: "Date not specified in CV",
      status: "Proposal · pending funding",
    },
    {
      name: "Teff Yield Prediction Using Machine Learning",
      subtitle: "Bahir Dar University-funded research",
      description:
        "Applied machine learning to teff yield prediction in the major producing districts of Adet, Mertulemariam, Mota, Bichena, Yetnora, and Gozamen.",
      period: "August 2019–2022",
      status: "Research project",
    },
    {
      name: "Online Learning Training for Amhara Region Teachers",
      subtitle: "Amhara Education Bureau · Internet Society-funded",
      description:
        "Delivered online-learning training for high-school teachers and ICT technicians in the Amhara region in collaboration with the Amhara Education Bureau and with Internet Society funding.",
      period: "March 1–10, 2021",
      status: "Training project",
    },
    {
      name: "Human Resource Management System for Amhara Industrial Park Corporation",
      subtitle: "Bahir Dar, Ethiopia · Bahir Dar University-funded",
      description:
        "Developed and implemented a human resource management system for Amhara Industrial Park Corporation.",
      period: "February–June 2019",
      status: "Software project",
    },
    {
      name: "Enterprise Resource Planning System for Tana Mobile PLC",
      subtitle: "Tana Mobile PLC",
      description:
        "Developed and implemented an enterprise resource planning system for Tana Mobile PLC.",
      period: "February–June 2019",
      status: "Software project",
    },
    {
      name: "Mango Disease Detection and Automatic Medication",
      subtitle: "Bahir Dar University-funded project",
      description:
        "Developed a project on mango disease detection and automatic medication.",
      period: "2018–2019",
      status: "Research project",
    },
  ],
  publications: [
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
  ],
};

export default defaultPortfolio;
