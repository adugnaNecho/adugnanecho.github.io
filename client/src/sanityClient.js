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
  profile.profileLinks =
    portfolio.profile?.profileLinks ?? defaultPortfolio.profile.profileLinks;

  return {
    ...defaultPortfolio,
    ...portfolio,
    profile,
    award: { ...defaultPortfolio.award, ...portfolio.award },
    education: portfolio.education ?? defaultPortfolio.education,
    experience: portfolio.experience ?? defaultPortfolio.experience,
    fellowships: portfolio.fellowships ?? defaultPortfolio.fellowships,
    trainings: portfolio.trainings ?? defaultPortfolio.trainings,
    coursesTaught: portfolio.coursesTaught ?? defaultPortfolio.coursesTaught,
    research: portfolio.research ?? defaultPortfolio.research,
    students: portfolio.students ?? defaultPortfolio.students,
    projects: portfolio.projects ?? defaultPortfolio.projects,
    publications: portfolio.publications ?? defaultPortfolio.publications,
  };
}
