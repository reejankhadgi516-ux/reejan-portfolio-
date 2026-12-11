import { PageFrame } from "@/components/PortfolioPage";

export default function WorkLoading() {
  return <PageFrame><section className="work-loading section-pad" aria-busy="true" aria-label="Loading selected work"><p className="section-label">SELECTED WORK</p><h1>Opening the collection.</h1><p role="status">Bringing the work into view…</p><div className="work-loading-preview" aria-hidden="true"/></section></PageFrame>;
}
