"use client";

import { createContext, useContext } from "react";
import { site } from "@/data/portfolio";

const SiteSettingsContext = createContext(site);

export function SiteSettingsProvider({ value, children }: { value: typeof site; children: React.ReactNode }) {
  return <SiteSettingsContext.Provider value={value}>{children}</SiteSettingsContext.Provider>;
}

export function useSiteSettings() { return useContext(SiteSettingsContext); }
