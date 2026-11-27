import Image from "next/image";
import { cn } from "@/lib/cn";
import { Pictogram, type PictogramName } from "./Pictogram";

/**
 * The traced client logo. Never recoloured; on dark surfaces it always sits on a white plate.
 * `eager` for the copies in the first viewport (the nav), so the brand mark never pops in late.
 */
export function Logo({ className, plate = false, eager = false }: { className?: string; plate?: boolean; eager?: boolean }) {
  const img = (
    <Image
      src="/brand/logo.svg"
      alt="SL Fire Service"
      width={1248}
      height={416}
      unoptimized
      loading={eager ? "eager" : "lazy"}
      draggable={false}
      className={cn("block h-auto select-none", plate ? "w-full" : className)}
    />
  );
  if (!plate) return img;
  return (
    <span className={cn("inline-flex items-center rounded-[10px] bg-white px-2.5 py-1.5 shadow-[0_1px_0_rgb(0_0_0/0.04)]", className)}>
      {img}
    </span>
  );
}

/** Red fire-equipment sign tile with a white pictogram. */
export function SignTile({
  name,
  className,
  size = "md",
}: {
  name: PictogramName;
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const box = size === "sm" ? "size-9" : size === "lg" ? "size-20" : "size-14";
  return (
    <span
      className={cn(
        "powder-coat relative inline-grid shrink-0 place-items-center rounded-sign bg-red text-white",
        "shadow-[inset_0_1px_0_rgb(255_255_255/0.22),inset_0_-2px_0_rgb(0_0_0/0.18)]",
        box,
        className,
      )}
      aria-hidden="true"
    >
      <Pictogram name={name} className="size-[64%]" />
    </span>
  );
}

/** Hazard stripe — used exactly twice on the page. */
export function HazardRule({ className }: { className?: string }) {
  return <div aria-hidden="true" className={cn("hazard h-1.5 w-full", className)} />;
}

/** Mono spec label, e.g. "ABC DRY POWDER · STORED PRESSURE". */
export function Label({ children, className }: { children: React.ReactNode; className?: string }) {
  return <span className={cn("label-mono", className)}>{children}</span>;
}
