"use client";

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./src/sanity/schema";

export default defineConfig({
  name: "reejan-portfolio",
  title: "Reejan Khadgi Portfolio",
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "missingProjectId",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  basePath: "/admin",
  plugins: [structureTool()],
  schema: { types: schemaTypes },
});
