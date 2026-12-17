"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const Preview = dynamic(() => import("./lab-preview").then((m) => m.LabPreview), { ssr: false });

// The parent reserves the preview's dimensions. Load the interactive modules
// only when the visitor approaches the Lab, keeping the links in the HTML.
export function CompactPreview({ slug }: { slug: string }) {
  const holder = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setReady(true);
      observer.disconnect();
    }, { rootMargin: "500px" });
    observer.observe(holder.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={holder} className="relative grid h-28 grid-cols-[minmax(0,1fr)] place-items-center overflow-hidden sm:h-36">
      {ready && <Preview slug={slug} compact />}
    </div>
  );
}
