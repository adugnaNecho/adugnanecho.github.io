import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { portfolioSchema } from "./sanity/schemas.js";

export default defineConfig({
  name: "personal-website",
  title: "Adugna Necho Mulatu — Website",
  basePath: "/admin",
  projectId: import.meta.env.VITE_SANITY_PROJECT_ID || "4ml5e4pg",
  dataset: import.meta.env.VITE_SANITY_DATASET || "production",
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Website content")
          .items([
            S.listItem()
              .title("Portfolio")
              .id("portfolio")
              .child(
                S.document()
                  .schemaType("portfolio")
                  .documentId("portfolio"),
              ),
          ]),
    }),
  ],
  schema: { types: portfolioSchema },
});
