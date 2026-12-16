import Image from "next/image";
import { AiNetworkIcon, HexagonIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import type { Highlight } from "@/data/profile";

const images = {
  synone: "/marks/synone-mark.webp",
  studia: "/marks/studia.svg",
  "school-os": "/marks/school-os-mark.webp",
};

export function ProjectMark({ id, compact = false }: { id: Highlight["id"]; compact?: boolean }) {
  const size = compact ? "size-5 min-[350px]:size-[22px] min-[390px]:size-6 shrink-0" : "size-[22px] shrink-0 min-[360px]:size-6";
  // The two layers follow the portfolio theme even when the OS theme differs.
  if (id === "grid") {
    return (
      <span aria-hidden className={`relative ${size}`}>
        <span className="absolute inset-0 bg-[#292929] [mask:url(/marks/grid-ink.svg)_center/contain_no-repeat] dark:bg-[#ebebeb]" />
        <span className="absolute inset-0 bg-[#2d7cf6] [mask:url(/marks/grid-blue.svg)_center/contain_no-repeat]" />
      </span>
    );
  }
  // Match Synapse's console BrandMark and Starter's landing page StarterMark.
  if (id === "synapse" || id === "starter") {
    return (
      <span aria-hidden className={`relative grid place-items-center rounded-[28%] bg-foreground text-background ${size}`}>
        <HugeiconsIcon icon={id === "synapse" ? AiNetworkIcon : HexagonIcon} size={15} strokeWidth={id === "synapse" ? 2 : 2.25} />
        {id === "starter" && <span className="absolute size-[5px] rounded-full bg-background" />}
      </span>
    );
  }
  return <Image src={images[id]} alt="" width={24} height={24} className={`rounded-[22%] ${size}`} />;
}
