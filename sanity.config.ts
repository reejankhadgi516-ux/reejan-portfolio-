"use client";

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./src/sanity/schema";
import PreparedProjectImport from "./src/sanity/PreparedProjectImport";

export default defineConfig({
  name: "reejan-portfolio",
  title: "Reejan Khadgi Portfolio",
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "missingProjectId",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  basePath: "/admin",
  tools: (previous) => [...previous, { name: "prepared-import", title: "Import projects", component: PreparedProjectImport }],
  plugins: [structureTool({
    structure: (S) => S.list().title("Portfolio editor").items([
      S.listItem().title("Start here · Site, photos & contact").id("siteSettings").child(S.document().schemaType("siteSettings").documentId("siteSettings")),
      S.divider(),
      S.documentTypeListItem("project").title("Work samples & case studies"),
      S.documentTypeListItem("journalEntry").title("Writing & poetry"),
      S.documentTypeListItem("musicEntry").title("Music & performances"),
      S.divider(),
      S.documentTypeListItem("experienceEntry").title("Experience"),
      S.documentTypeListItem("educationEntry").title("Education & certificates"),
      S.documentTypeListItem("skill").title("Skills shown in the doors"),
      S.divider(),
      S.documentTypeListItem("projectCategory").title("Optional categories"),
      S.documentTypeListItem("mediaAsset").title("Media notes"),
    ]),
  })],
  document: {
    newDocumentOptions: (previous) => previous.filter((item) => item.templateId !== "siteSettings"),
  },
  schema: { types: schemaTypes },
});
