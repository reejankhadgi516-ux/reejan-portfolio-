import { PracticePage } from "@/components/PracticePage";
import { practices } from "@/data/practice";
import { pageMetadata } from "@/lib/seo";

const practice = practices.marketing;
export const metadata = pageMetadata(practice.path, practice.seoTitle, practice.description, "/images/bytecode-social-refund.webp");
export default function DigitalMarketingPage() { return <PracticePage category="marketing" />; }
