import { createClient } from "@sanity/client";
import defaultPortfolio from "./defaultPortfolio.js";

const projectId =
  import.meta.env.VITE_SANITY_PROJECT_ID || "4ml5e4pg";
const dataset = import.meta.env.VITE_SANITY_DATASET || "production";

const client = projectId
  ? createClient({
      projectId,
      dataset,
      apiVersion: "2026-01-01",
      useCdn: true,
    })
  : null;

const portfolioQuery = `*[_type == "portfolio" && _id == "portfolio"][0]{
  ...,
  "profile": profile{
    ...,
    "portraitUrl": coalesce(portrait.asset->url, portraitUrl, "/adu-pic.jpg")
  }
}`;

function mergeByName(items, fallbackItems) {
  return [
    ...items,
    ...fallbackItems.filter(({ name }) => !items.some((item) => item.name === name)),
  ];
}

export async function fetchPortfolio() {
  if (!client) {
    return null;
  }

  const portfolio = await client.fetch(portfolioQuery);
  if (!portfolio) {
    return null;
  }

  const profile = { ...defaultPortfolio.profile, ...portfolio.profile };
  profile.aboutParagraphs =
    portfolio.profile?.aboutParagraphs ?? defaultPortfolio.profile.aboutParagraphs;
  const profileLinks =
    portfolio.profile?.profileLinks ?? defaultPortfolio.profile.profileLinks;
  const credlyProfileLink = defaultPortfolio.profile.profileLinks.find(
    ({ label }) => label === "Credly profile",
  );
  const studentProject = defaultPortfolio.projects.find(
    ({ name }) => name === "Intelligent Mango Health Monitoring Using Embedded AI",
  );
  const projects = (portfolio.projects ?? defaultPortfolio.projects).filter(
    ({ name }) => name !== studentProject?.name,
  );
  profile.profileLinks = profileLinks.some(({ url }) => url === credlyProfileLink.url)
    ? profileLinks
    : [...profileLinks, credlyProfileLink];

  return {
    ...defaultPortfolio,
    ...portfolio,
    profile,
    award: { ...defaultPortfolio.award, ...portfolio.award },
    awards: portfolio.awards ?? defaultPortfolio.awards,
    education: portfolio.education ?? defaultPortfolio.education,
    experience: portfolio.experience ?? defaultPortfolio.experience,
    fellowships: (portfolio.fellowships ?? defaultPortfolio.fellowships).map((item) =>
      item.name === "IETF 127 Fellowship"
        ? { ...item, period: "One week · San Francisco · Remote" }
        : item,
    ),
    trainings: portfolio.trainings ?? defaultPortfolio.trainings,
    credlyBadges: portfolio.credlyBadges ?? defaultPortfolio.credlyBadges,
    coursesTaught: portfolio.coursesTaught ?? defaultPortfolio.coursesTaught,
    research: portfolio.research ?? defaultPortfolio.research,
    mscAdvisees: portfolio.mscAdvisees ?? defaultPortfolio.mscAdvisees,
    phdStudents: portfolio.phdStudents ?? defaultPortfolio.phdStudents,
    bscStudents: mergeByName(
      (portfolio.bscStudents ?? []).filter(
        ({ projectTitle }) => projectTitle !== studentProject?.name,
      ),
      defaultPortfolio.bscStudents,
    ),
    students: portfolio.students ?? defaultPortfolio.students,
    conferenceParticipation:
      portfolio.conferenceParticipation ?? defaultPortfolio.conferenceParticipation,
    submissions: portfolio.submissions ?? defaultPortfolio.submissions,
    forumParticipation:
      portfolio.forumParticipation ?? defaultPortfolio.forumParticipation,
    projects: mergeByName(projects, studentProject ? [studentProject] : []),
    publications: portfolio.publications ?? defaultPortfolio.publications,
  };
}
