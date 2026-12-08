import type { Metadata } from "next";
import StudioClient from "./StudioClient";

export const metadata: Metadata = { title: "Portfolio Studio", robots: { index: false, follow: false } };
export default function AdminPage() {
  if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || !process.env.NEXT_PUBLIC_SANITY_DATASET) {
    return <main className="admin-setup"><p>REEJAN KHADGI / STUDIO</p><h1>Connect Sanity to activate the editor.</h1><p>The admin interface is installed, but no Sanity project is connected yet. Create a free Sanity project, set <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> and <code>NEXT_PUBLIC_SANITY_DATASET</code> in <code>.env.local</code>, add this localhost origin with credentials under Sanity CORS settings, then restart the app. Sign in with your Sanity account to edit and publish.</p><a href="https://www.sanity.io/manage" target="_blank" rel="noopener noreferrer">Open Sanity project manager ↗</a></main>;
  }
  return <StudioClient />;
}
