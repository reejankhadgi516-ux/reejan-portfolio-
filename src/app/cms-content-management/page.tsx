import { PracticePage } from "@/components/PracticePage";
import { practices } from "@/data/practice";
import { pageMetadata } from "@/lib/seo";

const practice = practices.cms;
export const metadata = pageMetadata(practice.path, practice.seoTitle, practice.description, "/images/halkhabar-jobs-clean.webp");
export default function ContentManagementPage() { return <PracticePage category="cms" />; }
