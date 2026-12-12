import { PracticePage } from "@/components/PracticePage";
import { practices } from "@/data/practice";
import { pageMetadata } from "@/lib/seo";

const practice = practices.design;
export const metadata = pageMetadata(practice.path, practice.seoTitle, practice.description, "/images/golden-hours-design.webp");
export default function GraphicDesignPage() { return <PracticePage category="design" />; }
