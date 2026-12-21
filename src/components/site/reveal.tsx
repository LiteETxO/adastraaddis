import { useEffect, type ElementType } from "react";

/**
 * Headline: splits its text into words and plays a staggered rise when the
 * heading scrolls into view. The words are rendered in their final place on
 * the server, so nothing is hidden before the animation; the rise only plays
 * once the heading is on screen, and never for reduced-motion visitors.
 */
export function Headline({
  as: Tag = "h2",
  text,
  accent,
  className,
  id,
}: {
  as?: ElementType;
  text: string;
  /** A word to set in the accent colour. */
  accent?: string;
  className?: string;
  id?: string;
}) {
  const words = text.split(" ");
  return (
    <Tag className={`aa-words ${className ?? ""}`.trim()} id={id} data-reveal="">
      {words.map((word, i) => (
        <span key={`${word}-${i}`}>
          <span className="aa-word-mask">
            <span
              className={word === accent ? "aa-word aa-word--accent" : "aa-word"}
              style={{ ["--i" as string]: i } as React.CSSProperties}
            >
              {word}
            </span>
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}

/** Marks [data-reveal] elements with data-in once they enter the viewport. */
export function MotionObserver() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const nodes = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.in = "true";
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.25 },
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);
  return null;
}
