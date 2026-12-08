"use client";

import dynamic from "next/dynamic";

const StudioRuntime = dynamic(() => import("./StudioRuntime"), { ssr: false });

export default function StudioClient() {
  return <StudioRuntime />;
}
