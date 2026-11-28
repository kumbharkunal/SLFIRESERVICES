import Image from "next/image";
import manifest from "@/content/images.manifest.json";
import generated from "@/content/images.generated.json";
import { cn } from "@/lib/cn";

type SlotName = keyof typeof manifest;
type Generated = { src: string; width: number; height: number; blurDataURL: string; placeholder: boolean };

export function slotInfo(slot: SlotName) {
  const g = (generated as Record<string, Generated>)[slot];
  const m = manifest[slot];
  return { ...g, alt: m.alt, kind: m.kind as "ai" | "real" | "stock", focal: m.focal };
}

/**
 * An image slot from src/content/images.manifest.json. Until a PNG is dropped in, the pipeline serves a
 * brand-tinted placeholder from the same path, so this always renders something finished.
 */
export function SlotImage({
  slot,
  sizes,
  className,
  imgClassName,
  preload = false,
}: {
  slot: SlotName;
  sizes: string;
  className?: string;
  imgClassName?: string;
  preload?: boolean;
}) {
  const info = slotInfo(slot);
  const [fx, fy] = info.focal;
  return (
    <div className={cn("relative overflow-hidden", className)}>
      <Image
        src={info.src}
        alt={info.placeholder ? "" : info.alt}
        width={info.width}
        height={info.height}
        sizes={sizes}
        placeholder={info.placeholder ? "empty" : "blur"}
        blurDataURL={info.placeholder ? undefined : info.blurDataURL}
        preload={preload}
        className={cn("h-full w-full object-cover", imgClassName)}
        style={{ objectPosition: `${fx * 100}% ${fy * 100}%` }}
      />
    </div>
  );
}
