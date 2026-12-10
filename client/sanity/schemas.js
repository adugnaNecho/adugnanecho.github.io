import { defineField, defineType } from "sanity";
import defaultPortfolio from "../src/defaultPortfolio.js";

const profileLink = defineType({
  name: "profileLink",
  title: "Profile link",
  type: "object",
  fields: [
    defineField({ name: "label", title: "Label", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "url", title: "URL", type: "url", validation: (rule) => rule.required() }),
  ],
  preview: { select: { title: "label", subtitle: "url" } },
});

const educationItem = defineType({
  name: "educationItem",
  title: "Education",
  type: "object",
  fields: [
    defineField({ name: "degree", title: "Degree", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "institution", title: "Institution", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "period", title: "Period", type: "string" }),
  ],
  preview: { select: { title: "degree", subtitle: "institution" } },
});

const experienceItem = defineType({
  name: "experienceItem",
  title: "Experience",
  type: "object",
  fields: [
    defineField({ name: "role", title: "Role", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "organization", title: "Organization", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "period", title: "Period", type: "string" }),
    defineField({ name: "description", title: "Description", type: "text", rows: 4 }),
  ],
  preview: { select: { title: "role", subtitle: "organization" } },
});

const fellowshipItem = defineType({
  name: "fellowshipItem",
  title: "Fellowship",
  type: "object",
  fields: [
    defineField({ name: "name", title: "Name", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "organization", title: "Organization", type: "string" }),
    defineField({ name: "period", title: "Period", type: "string" }),
  ],
  preview: { select: { title: "name", subtitle: "organization" } },
});

const trainingItem = defineType({
  name: "trainingItem",
  title: "Training",
  type: "object",
  fields: [
    defineField({ name: "name", title: "Name", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "period", title: "Period", type: "string" }),
  ],
  preview: { select: { title: "name", subtitle: "period" } },
});

const researchItem = defineType({
  name: "researchItem",
  title: "Research area",
  type: "object",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "description", title: "Description", type: "text", rows: 4 }),
    defineField({
      name: "iconKey",
      title: "Icon",
      type: "string",
      options: {
        list: [
          { title: "Wireless", value: "radio" },
          { title: "Network", value: "network" },
          { title: "AI", value: "brainCircuit" },
          { title: "Embedded systems", value: "cpu" },
        ],
      },
    }),
    defineField({ name: "tags", title: "Tags", type: "array", of: [{ type: "string" }] }),
  ],
  preview: { select: { title: "title" } },
});

const projectItem = defineType({
  name: "projectItem",
  title: "Project",
  type: "object",
  fields: [
    defineField({ name: "name", title: "Name", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "subtitle", title: "Subtitle", type: "string" }),
    defineField({ name: "description", title: "Description", type: "text", rows: 4 }),
    defineField({ name: "period", title: "Period", type: "string" }),
    defineField({ name: "status", title: "Status", type: "string" }),
  ],
  preview: { select: { title: "name", subtitle: "status" } },
});

const studentItem = defineType({
  name: "studentItem",
  title: "Student or mentee",
  type: "object",
  fields: [
    defineField({ name: "name", title: "Student or mentee name", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "status",
      title: "Status",
      type: "string",
      options: {
        list: [
          { title: "Current student", value: "Current" },
          { title: "Alumni", value: "Alumni" },
          { title: "Mentee", value: "Mentee" },
        ],
      },
    }),
    defineField({ name: "program", title: "Program or degree", type: "string" }),
    defineField({ name: "period", title: "Period", type: "string" }),
    defineField({ name: "projectTitle", title: "Project or research topic", type: "string" }),
    defineField({ name: "projectDescription", title: "Project description", type: "text", rows: 4 }),
    defineField({ name: "profileUrl", title: "Public profile or project URL", type: "url" }),
  ],
  preview: { select: { title: "name", subtitle: "projectTitle" } },
});

const publicationItem = defineType({
  name: "publicationItem",
  title: "Publication",
  type: "object",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "venue", title: "Journal or conference", type: "string" }),
    defineField({ name: "doi", title: "DOI", type: "string" }),
    defineField({ name: "citationId", title: "Google Scholar citation ID", type: "string" }),
  ],
  preview: { select: { title: "title", subtitle: "venue" } },
});

export const portfolioSchema = [
  profileLink,
  educationItem,
  experienceItem,
  fellowshipItem,
  trainingItem,
  researchItem,
  projectItem,
  studentItem,
  publicationItem,
  defineType({
    name: "portfolio",
    title: "Portfolio",
    type: "document",
    initialValue: defaultPortfolio,
    fields: [
      defineField({
        name: "profile",
        title: "Profile and homepage",
        type: "object",
        fields: [
          defineField({ name: "name", title: "Name", type: "string", validation: (rule) => rule.required() }),
          defineField({ name: "title", title: "Professional title", type: "string" }),
          defineField({ name: "institution", title: "Institution", type: "string" }),
          defineField({ name: "postdoctoralInstitution", title: "Postdoctoral institution", type: "string" }),
          defineField({ name: "location", title: "Location", type: "string" }),
          defineField({ name: "email", title: "Email", type: "string" }),
          defineField({ name: "portrait", title: "Portrait", type: "image", options: { hotspot: true } }),
          defineField({ name: "portraitUrl", title: "Portrait URL (fallback)", type: "string" }),
          defineField({ name: "portraitAlt", title: "Portrait description", type: "string" }),
          defineField({ name: "availability", title: "Short introduction label", type: "string" }),
          defineField({ name: "heroHeadline", title: "Homepage headline", type: "string" }),
          defineField({ name: "heroHighlight", title: "Headline highlight", type: "string" }),
          defineField({ name: "heroIntroduction", title: "Homepage introduction", type: "text", rows: 4 }),
          defineField({ name: "heroCaption", title: "Photo caption", type: "string" }),
          defineField({ name: "heroCaptionDetail", title: "Photo caption detail", type: "string" }),
          defineField({ name: "aboutLead", title: "About introduction", type: "text", rows: 3 }),
          defineField({ name: "aboutParagraphs", title: "About paragraphs", type: "array", of: [{ type: "text" }] }),
          defineField({ name: "credentialInstitution", title: "Institution credential", type: "string" }),
          defineField({ name: "credentialDiscipline", title: "Discipline credential", type: "string" }),
          defineField({ name: "credentialResearchDomain", title: "Research-domain credential", type: "string" }),
          defineField({ name: "profileLinks", title: "Professional profile links", type: "array", of: [{ type: "profileLink" }] }),
          defineField({ name: "scholarProfileUrl", title: "Google Scholar profile URL", type: "url" }),
        ],
      }),
      defineField({
        name: "award",
        title: "Award",
        type: "object",
        fields: [
          defineField({ name: "title", title: "Award", type: "string" }),
          defineField({ name: "description", title: "Details", type: "string" }),
        ],
      }),
      defineField({ name: "education", title: "Education", type: "array", of: [{ type: "educationItem" }] }),
      defineField({ name: "experience", title: "Professional experience", type: "array", of: [{ type: "experienceItem" }] }),
      defineField({ name: "fellowships", title: "Fellowships and visits", type: "array", of: [{ type: "fellowshipItem" }] }),
      defineField({ name: "coursesTaught", title: "Courses taught", type: "array", of: [{ type: "string" }] }),
      defineField({ name: "trainings", title: "Training and workshops", type: "array", of: [{ type: "trainingItem" }] }),
      defineField({ name: "research", title: "Research areas", type: "array", of: [{ type: "researchItem" }] }),
      defineField({ name: "students", title: "Students and mentees", type: "array", of: [{ type: "studentItem" }] }),
      defineField({ name: "projects", title: "Projects", type: "array", of: [{ type: "projectItem" }] }),
      defineField({ name: "publications", title: "Publications", type: "array", of: [{ type: "publicationItem" }] }),
    ],
    preview: {
      select: {
        title: "profile.name",
        subtitle: "profile.title",
      },
    },
  }),
];
