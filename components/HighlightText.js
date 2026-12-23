// Bolds the numbers and key technologies in a sentence so recruiters can
// scan a bullet point and immediately see the impact (35%, 20+, 1.5s …).
const PATTERN =
  /(\d+(?:\.\d+)?\s?(?:%|\+|ms|s\b|x\b)|\b(?:React\.js|Next\.js|TypeScript|TanStack Query|Redux Toolkit|Redux|STAAH|Core Web Vitals|SSR\/ISR|Shopify|Figma)\b)/g;

export default function HighlightText({ text, className = "" }) {
  const parts = String(text).split(PATTERN);
  return (
    <span className={className}>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="font-semibold text-ink dark:text-paper">
            {part}
          </strong>
        ) : (
          part
        )
      )}
    </span>
  );
}
