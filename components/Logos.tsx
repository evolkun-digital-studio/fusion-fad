import { logos, type LogoKey } from "@/lib/logos";

const isLogo = (k: string): k is LogoKey => k in logos;

/** Brand colours too pale to read on white (Mailchimp yellow, Klarna pink) fall back to ink, as those brands do. */
const readable = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return 0.299 * r + 0.587 * g + 0.114 * b < 190 ? hex : "var(--ink)";
};

type LogoProps = {
  name: LogoKey;
  className?: string;
  decorative?: boolean;
  /** "brand" draws the mark in its own colour; "ink" follows the text colour. */
  tone?: "brand" | "ink";
};

/** A single brand mark. */
export function Logo({ name, className = "h-4 w-4", decorative = false, tone = "brand" }: LogoProps) {
  const { title, hex, path } = logos[name];
  return (
    <svg
      viewBox="0 0 24 24"
      className={`flex-none fill-current ${className}`}
      style={tone === "brand" ? { color: readable(hex) } : undefined}
      {...(decorative ? { "aria-hidden": true } : { role: "img", "aria-label": title })}
    >
      <path d={path} />
    </svg>
  );
}

/**
 * Platforms and tools as logo + name pairs. Entries that are not in lib/logos
 * (ChatGPT, Klaviyo…) show as their name only, never as a redrawn mark.
 */
export function ToolList({ items, className = "", size = "sm" }: { items: readonly string[]; className?: string; size?: "xs" | "sm" }) {
  const icon = size === "xs" ? "h-3.5 w-3.5" : "h-4 w-4";
  const text = size === "xs" ? "text-xs" : "text-sm";
  return (
    <ul className={`flex flex-wrap items-center gap-x-5 gap-y-2.5 ${className}`}>
      {items.map((k) => (
        <li key={k} className={`inline-flex items-center gap-2 font-ui ${text}`}>
          {isLogo(k) ? (
            <>
              <Logo name={k} className={icon} decorative />
              <span>{logos[k].title}</span>
            </>
          ) : (
            <span>{k}</span>
          )}
        </li>
      ))}
    </ul>
  );
}
