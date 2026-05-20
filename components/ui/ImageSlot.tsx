import Image from "next/image";
import { existsSync } from "node:fs";
import path from "node:path";
import { cn } from "@/lib/cn";

interface Props {
  /** Filename inside /public/figma/. e.g. "growth-engine.png" */
  src: string;
  alt: string;
  /** Optional Figma node ID, surfaced as a caption while the export is missing. */
  figmaNode?: string;
  /** Aspect ratio in width/height form (e.g., "16/9"). */
  ratio?: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

/**
 * Renders a Figma-exported image once /public/figma/<src> exists.
 * Otherwise renders a tasteful neutral block — never a broken image, never Unsplash filler.
 * SSR-checks the filesystem so production builds know which path to take.
 */
export function ImageSlot({
  src,
  alt,
  figmaNode,
  ratio = "16/9",
  className,
  priority = false,
  sizes = "(max-width: 768px) 100vw, (max-width: 1280px) 80vw, 1200px",
}: Props) {
  const filePath = path.join(process.cwd(), "public", "figma", src);
  const exists = existsSync(filePath);

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden rounded-card bg-canvas-soft",
        className,
      )}
      style={{ aspectRatio: ratio }}
    >
      {exists ? (
        <Image
          src={`/figma/${src}`}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-center">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-mute">
            Figma asset
          </span>
          <span className="font-mono text-[10px] text-ink-mute/70">
            /public/figma/{src}
            {figmaNode && (
              <>
                {" "}· node <span className="text-accent">{figmaNode}</span>
              </>
            )}
          </span>
        </div>
      )}
    </div>
  );
}
