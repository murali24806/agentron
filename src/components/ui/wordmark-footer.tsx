"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// at least 44 px tall wherever a finger taps it
const tap =
  "max-md:inline-flex max-md:min-h-11 max-md:items-center pointer-coarse:inline-flex pointer-coarse:min-h-11 pointer-coarse:items-center";
const wordmarkFont =
  "var(--font-display, 'Orbitron', 'Plus Jakarta Sans', system-ui, sans-serif)";

export type FooterColumn = {
  title: string;
  links: { label: string; href: string }[];
};

export interface WordmarkFooterProps extends React.HTMLAttributes<HTMLElement> {
  /** The product name: the wordmark top left and the large name at the bottom. */
  name: string;
  /** The name in the © line. */
  legalName?: string;
  year: number;
  description?: string;
  email?: string;
  /** A short status line next to a green dot, such as "All systems normal". */
  status?: string;
  /** What screen readers call the footer navigation. */
  navLabel?: string;
  columns: FooterColumn[];
  /** A small link at the end of the bottom line. */
  credit?: { label: string; href: string };
  /** Optional SPA click interceptor for internal anchor/route links. */
  onLinkClick?: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
}

/**
 * Full-width footer with a short description, link columns that fold on phones,
 * and an animated oversized wordmark fitted cleanly across the screen.
 */
export function WordmarkFooter({
  name,
  legalName,
  year,
  description,
  email,
  status,
  navLabel = "Footer",
  columns,
  credit,
  onLinkClick,
  className,
  ...props
}: WordmarkFooterProps) {
  const letters = Array.from(name);

  return (
    <footer
      className={cn(
        "relative w-full overflow-hidden bg-background text-foreground",
        className
      )}
      {...props}
    >
      <style>{`
        .footer-wordmark-row {
          width: 100%;
          padding-inline: clamp(0.75rem, 2vw, 2.25rem);
          padding-top: 0.4rem;
          padding-bottom: 0.25rem;
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          user-select: none;
          pointer-events: none;
        }
        .footer-wordmark-char {
          display: inline-block;
          font-family: ${wordmarkFont};
          font-weight: 800;
          font-size: clamp(36px, 12.2vw, 260px);
          line-height: 0.9;
          color: transparent;
          background-image: linear-gradient(
            180deg,
            rgba(125, 211, 252, 0.65) 0%,
            rgba(253, 186, 116, 0.34) 56%,
            rgba(15, 37, 68, 0.04) 100%
          );
          -webkit-background-clip: text;
          background-clip: text;
          animation: footerCharFloat 3.6s ease-in-out infinite;
          will-change: transform, opacity;
        }
        @keyframes footerCharFloat {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-7px);
          }
        }
      `}</style>

      <div className="container grid w-full gap-12 pt-14 pb-10 max-md:gap-6 max-md:pt-10 max-md:pb-6 md:grid-cols-12">
        <div className="md:col-span-5">
          <span
            className="block text-[26px] leading-none tracking-[0.04em]"
            style={{ fontFamily: wordmarkFont, fontWeight: 700 }}
          >
            {name}
          </span>
          {description && (
            <p className="mt-4 max-w-[380px] text-[14px] leading-[22px] text-muted-foreground">
              {description}
            </p>
          )}
          {status && (
            <p className="mt-5 inline-flex items-center gap-2 text-[13px] font-medium text-muted-foreground">
              <span
                className="size-2 rounded-full bg-emerald-500"
                aria-hidden="true"
              />
              {status}
            </p>
          )}
        </div>

        <nav
          aria-label={navLabel}
          className="grid grid-cols-2 gap-8 max-md:hidden md:col-span-7 md:grid-cols-3"
        >
          {columns.map((col) => (
            <div key={col.title}>
              <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-muted-foreground/80 uppercase">
                {col.title}
              </p>
              <ul className="mt-4 grid gap-2.5 pointer-coarse:mt-2 pointer-coarse:gap-0">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      onClick={(e) => onLinkClick?.(e, l.href)}
                      className={cn(
                        "text-[14px] text-muted-foreground transition-colors hover:text-foreground",
                        tap
                      )}
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        {/* phones: each column folds away; tap a heading to open it */}
        <nav aria-label={navLabel} className="grid gap-1 md:hidden">
          {columns.map((col) => (
            <details
              key={col.title}
              className="group rounded-2xl open:bg-foreground/[0.03]"
            >
              <summary className="flex h-14 cursor-pointer list-none items-center justify-between px-4 [&::-webkit-details-marker]:hidden">
                <span className="font-mono text-[12px] tracking-[0.14em] text-muted-foreground uppercase">
                  {col.title}
                </span>
                <Plus
                  className="size-4 text-muted-foreground/80 transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </summary>
              <ul className="px-4 pb-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      onClick={(e) => onLinkClick?.(e, l.href)}
                      className="block py-3 text-[15px] text-muted-foreground"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </nav>
      </div>

      <div className="container flex w-full flex-col gap-2 pb-4 text-[13px] text-muted-foreground/80 sm:flex-row sm:items-center sm:gap-6">
        <p className="font-mono tabular-nums">
          © {year} {legalName ?? name}
        </p>
        {email && (
          <a href={`mailto:${email}`} className={cn("hover:text-foreground", tap)}>
            {email}
          </a>
        )}
        {credit && (
          <a
            href={credit.href}
            onClick={(e) => onLinkClick?.(e, credit.href)}
            className={cn("hover:text-foreground sm:ml-auto", tap)}
          >
            {credit.label}
          </a>
        )}
      </div>

      {/* Full-width fitted & animated AGENTRON wordmark */}
      <div aria-hidden="true" className="footer-wordmark-row">
        {letters.map((char, idx) => (
          <motion.span
            key={`${char}-${idx}`}
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{
              duration: 0.5,
              delay: idx * 0.055,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ display: "inline-block" }}
          >
            <span
              className="footer-wordmark-char"
              style={{
                animationDelay: `${(idx * 0.22).toFixed(2)}s`,
              }}
            >
              {char}
            </span>
          </motion.span>
        ))}
      </div>
    </footer>
  );
}

export default WordmarkFooter;
