import { jsPDF } from "jspdf";

const pageWidth = 210;
const margin = 17;
const contentWidth = pageWidth - margin * 2;
const footerY = 285;

function cleanText(value) {
  return String(value ?? "")
    .replace(/[–—]/g, "-")
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/·/g, "|");
}

export function createCVDocument(portfolio) {
  const { profile } = portfolio;
  const doc = new jsPDF({ format: "a4", unit: "mm" });
  let y = 18;

  doc.setProperties({
    title: `Curriculum Vitae - ${profile.name}`,
    author: profile.name,
    subject: "Academic curriculum vitae",
  });

  const addPage = () => {
    doc.addPage();
    y = 18;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(35, 67, 103);
    doc.text(`${cleanText(profile.name)} | CURRICULUM VITAE`, margin, y);
    y += 6;
    doc.setDrawColor(218, 228, 239);
    doc.line(margin, y, pageWidth - margin, y);
    y += 9;
  };

  const ensureSpace = (height) => {
    if (y + height > footerY - 5) addPage();
  };

  const writeText = (value, { size = 9.5, style = "normal", color = [62, 78, 98], indent = 0, gap = 1.2 } = {}) => {
    if (!value) return;
    doc.setFont("helvetica", style);
    doc.setFontSize(size);
    doc.setTextColor(...color);
    const lines = doc.splitTextToSize(cleanText(value), contentWidth - indent);
    const lineHeight = size * 0.45 + gap;

    lines.forEach((line) => {
      ensureSpace(lineHeight);
      doc.text(line, margin + indent, y);
      y += lineHeight;
    });
  };

  const writeSection = (title) => {
    ensureSpace(13);
    y += 3;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(35, 88, 143);
    doc.text(cleanText(title.toUpperCase()), margin, y);
    y += 2;
    doc.setDrawColor(220, 230, 240);
    doc.line(margin, y, pageWidth - margin, y);
    y += 5;
  };

  const writeEntry = ({ title, subtitle, period, description, tags }) => {
    if (period) writeText(period, { size: 8.5, style: "bold", color: [45, 105, 163], gap: 0.5 });
    if (title) writeText(title, { size: 9.5, style: "bold", color: [35, 53, 75], gap: 0.6 });
    if (subtitle) writeText(subtitle, { size: 8.8, color: [79, 99, 122], gap: 0.5 });
    if (description) writeText(description, { size: 8.7, color: [75, 88, 105], indent: 2 });
    if (tags?.length) writeText(`Focus: ${tags.join(", ")}`, { size: 8.3, color: [90, 106, 125] });
    y += 2.5;
  };

  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.setTextColor(22, 60, 112);
  doc.text(cleanText(profile.name), margin, y);
  y += 8;
  writeText(profile.title, { size: 11, style: "bold", color: [48, 76, 107], gap: 1 });
  writeText([profile.institution, profile.postdoctoralInstitution].filter(Boolean).join(" | "), {
    size: 9,
    color: [77, 95, 116],
  });
  writeText([profile.email, profile.location].filter(Boolean).join(" | "), {
    size: 8.8,
    color: [77, 95, 116],
  });
  y += 2;

  if (profile.aboutLead || profile.aboutParagraphs?.length) {
    writeSection("Professional profile");
    writeText(profile.aboutLead);
    profile.aboutParagraphs?.forEach((paragraph) => writeText(paragraph));
  }

  if (portfolio.education?.length) {
    writeSection("Education");
    portfolio.education.forEach((item) =>
      writeEntry({
        title: item.degree,
        subtitle: item.institution,
        period: item.period,
      }),
    );
  }

  if (portfolio.experience?.length) {
    writeSection("Academic and professional experience");
    portfolio.experience.forEach((item) =>
      writeEntry({
        title: item.role,
        subtitle: item.organization,
        period: item.period,
        description: item.description,
      }),
    );
  }

  if (portfolio.fellowships?.length) {
    writeSection("Fellowships and research visits");
    portfolio.fellowships.forEach((item) =>
      writeEntry({
        title: item.name,
        subtitle: item.organization,
        period: item.period,
      }),
    );
  }

  if (portfolio.research?.length) {
    writeSection("Research areas");
    portfolio.research.forEach((item) =>
      writeEntry({
        title: item.title,
        description: item.description,
        tags: item.tags,
      }),
    );
  }

  if (portfolio.projects?.length) {
    writeSection("Selected projects and initiatives");
    portfolio.projects.forEach((item) =>
      writeEntry({
        title: item.name,
        subtitle: item.subtitle,
        period: item.period,
        description: item.description,
      }),
    );
  }

  if (portfolio.publications?.length) {
    writeSection("Selected publications");
    portfolio.publications.forEach((item, index) =>
      writeEntry({
        title: `${index + 1}. ${item.title}`,
        subtitle: item.venue,
        description: item.doi ? `https://doi.org/${cleanText(item.doi).replace(/^https?:\/\/doi\.org\//, "")}` : "",
      }),
    );
  }

  if (portfolio.coursesTaught?.length) {
    writeSection("Courses taught");
    portfolio.coursesTaught.forEach((course) => writeText(`- ${course}`, { size: 8.8, indent: 2, gap: 0.6 }));
    y += 2;
  }

  if (portfolio.trainings?.length) {
    writeSection("Professional training and workshops");
    portfolio.trainings.forEach((item) =>
      writeEntry({ title: item.name, period: item.period }),
    );
  }

  if (portfolio.award?.title || portfolio.award?.description) {
    writeSection("Awards and recognition");
    writeEntry({ title: portfolio.award.title, description: portfolio.award.description });
  }

  if (portfolio.students?.length) {
    writeSection("Students and mentees");
    portfolio.students.forEach((item) =>
      writeEntry({
        title: item.name,
        subtitle: [item.status, item.program].filter(Boolean).join(" | "),
        period: item.period,
        description: [item.projectTitle, item.projectDescription].filter(Boolean).join(": "),
      }),
    );
  }

  const profileLinks = [
    ...(profile.profileLinks ?? []),
    ...(profile.scholarProfileUrl ? [{ label: "Google Scholar", url: profile.scholarProfileUrl }] : []),
  ];
  if (profileLinks.length) {
    writeSection("Professional profiles");
    profileLinks.forEach(({ label, url }) => writeText(`${label}: ${url}`, { size: 8.3, gap: 0.5 }));
  }

  const pageCount = doc.getNumberOfPages();
  for (let page = 1; page <= pageCount; page += 1) {
    doc.setPage(page);
    doc.setDrawColor(218, 228, 239);
    doc.line(margin, footerY, pageWidth - margin, footerY);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(112, 126, 144);
    doc.text(`${cleanText(profile.name)} | Curriculum Vitae`, margin, footerY + 5);
    doc.text(`Page ${page} of ${pageCount}`, pageWidth - margin, footerY + 5, { align: "right" });
  }

  return doc;
}

export function downloadCV(portfolio) {
  createCVDocument(portfolio).save("Adugna_Necho_Mulatu_CV.pdf");
}
