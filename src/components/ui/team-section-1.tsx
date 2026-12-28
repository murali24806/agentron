import * as React from 'react';
import { motion } from 'framer-motion';
import { Linkedin } from 'lucide-react';
import { cn } from '../../lib/utils';

export interface SocialLink {
  icon: React.ElementType;
  href: string;
  label?: string;
}

export interface TeamSectionMember {
  id: string;
  name: string;
  designation: string;
  initials?: string;
  accent?: string;
  imageSrc: string;
  socialLinks?: SocialLink[];
}

export interface TeamSectionBlock {
  id: string;
  title: string;
  span?: 'full' | 'half';
  sheetBg: string;
  titlePillBg: string;
  titlePillText: string;
  members: TeamSectionMember[];
}

export interface TeamSectionProps extends React.HTMLAttributes<HTMLDivElement> {
  eyebrow?: string;
  title: string;
  blocks: TeamSectionBlock[];
  onCardHover?: () => void;
  onActionClick?: () => void;
}

export const TeamSection = React.forwardRef<HTMLDivElement, TeamSectionProps>(
  (
    {
      eyebrow = 'O U R',
      title = 'ORGANISING CREW',
      blocks,
      onCardHover,
      onActionClick,
      className,
      ...props
    },
    ref
  ) => {
    const [failedImages, setFailedImages] = React.useState<Record<string, boolean>>({});
    const [activeMemberId, setActiveMemberId] = React.useState<string | null>(null);
    const rootRef = React.useRef<HTMLDivElement | null>(null);
    const gridId = React.useId().replace(/:/g, '');

    React.useEffect(() => {
      const handleOutside = (event: PointerEvent) => {
        if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
          setActiveMemberId(null);
        }
      };
      document.addEventListener('pointerdown', handleOutside);
      return () => document.removeEventListener('pointerdown', handleOutside);
    }, []);

    return (
      <section
        ref={ref}
        className={cn('relative w-full overflow-hidden py-4 md:py-6', className)}
        {...props}
      >
        <div
          ref={rootRef}
          className="mx-auto w-full max-w-[min(95vw,1220px)] px-3 sm:px-5 lg:px-6"
        >
          {/* Header Section */}
          <header className="mb-4 text-center">
            <h1
              className="text-3xl font-extrabold uppercase tracking-tight text-white sm:text-4xl md:text-5xl"
              style={{
                fontFamily: "'Russo One', var(--font-display), sans-serif",
                textShadow: '0 3px 0 #05070B',
              }}
            >
              <span className="mb-1 block text-sm font-semibold tracking-[0.35em] text-[#FFDD00] sm:text-base">
                {eyebrow}
              </span>
              {title}
            </h1>
          </header>

          {/* Marvel Cartoon Squad Teamwork Visual sitting cleanly on top of Block 1 */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="relative z-20 mx-auto -mb-[7px] flex w-[clamp(220px,46vw,340px)] justify-center select-none pointer-events-none"
          >
            <img
              src="/assets/avengers-peeking-labs.png"
              alt="Avengers cartoon squad working together"
              className="block h-auto w-full drop-shadow-[0_6px_12px_rgba(5,7,11,0.45)]"
            />
          </motion.div>

          {/* 7 Bright Comic Team Blocks */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {blocks.map((block) => {
              const spanClass =
                block.span === 'half' ? 'lg:col-span-6' : 'lg:col-span-12';
              const memberCount = block.members.length;
              const memberGridClass =
                memberCount === 2
                  ? 'mx-auto grid max-w-md grid-cols-2 gap-3 sm:gap-5'
                  : memberCount === 3
                  ? 'grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3.5'
                  : 'grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5';

              return (
                <div
                  key={block.id}
                  className={cn(
                    'relative w-full overflow-hidden rounded-2xl border-[2.5px] border-[#05070B] p-4 sm:p-5 shadow-[6px_6px_0_#05070B]',
                    spanClass
                  )}
                  style={{ backgroundColor: block.sheetBg }}
                >
                  {/* Subtle Background Grid from team-section-1 prompt */}
                  <div className="pointer-events-none absolute inset-0 z-0 opacity-[0.07]">
                    <svg className="h-full w-full" fill="none" aria-hidden="true">
                      <defs>
                        <pattern
                          id={`team-grid-${gridId}-${block.id}`}
                          x="0"
                          y="0"
                          width="20"
                          height="20"
                          patternUnits="userSpaceOnUse"
                        >
                          <path
                            d="M20 0L0 0 0 20"
                            fill="none"
                            stroke="#05070B"
                            strokeWidth="0.6"
                          />
                        </pattern>
                      </defs>
                      <rect
                        width="100%"
                        height="100%"
                        fill={`url(#team-grid-${gridId}-${block.id})`}
                      />
                    </svg>
                  </div>

                  {/* Block Title Bar */}
                  <div className="relative z-10 mb-4 flex items-center gap-3">
                    <span className="h-[2px] flex-1 bg-[#05070B]/80" aria-hidden="true" />
                    <span
                      className="rounded-md border-2 border-[#05070B] px-3 py-0.5 font-mono text-[11px] font-extrabold uppercase tracking-wider shadow-[2px_2px_0_#05070B]"
                      style={{
                        backgroundColor: block.titlePillBg,
                        color: block.titlePillText,
                      }}
                    >
                      {block.title}
                    </span>
                    <span className="h-[2px] flex-1 bg-[#05070B]/80" aria-hidden="true" />
                  </div>

                  {/* Box-Free TeamSection Circular Member Grid (fits 2, 3, or 4 cleanly on 1 desktop row) */}
                  <div className={cn('relative z-10 items-start', memberGridClass)}>
                    {block.members.map((member) => {
                      const accent = member.accent ?? '#1D4ED8';
                      const showImage =
                        Boolean(member.imageSrc) && !failedImages[member.id];
                      const isActive = activeMemberId === member.id;
                      const initials =
                        member.initials ??
                        member.name
                          .split(/\s+/)
                          .filter(Boolean)
                          .slice(0, 2)
                          .map((p) => p[0]?.toUpperCase() ?? '')
                          .join('');

                      const links =
                        member.socialLinks && member.socialLinks.length > 0
                          ? member.socialLinks
                          : [{ icon: Linkedin, href: '#', label: 'LinkedIn' }];

                      return (
                        <div
                          key={member.id}
                          onMouseEnter={() => {
                            onCardHover?.();
                          }}
                          onMouseLeave={() => {
                            setActiveMemberId((prev) =>
                              prev === member.id ? null : prev
                            );
                          }}
                          onPointerDown={(e) => {
                            if (e.pointerType !== 'mouse') {
                              onActionClick?.();
                              setActiveMemberId((prev) =>
                                prev === member.id ? null : member.id
                              );
                            }
                          }}
                          className={cn(
                            'group relative flex w-full cursor-pointer flex-col items-center justify-end overflow-hidden rounded-2xl px-1.5 py-2 text-center transition-transform duration-200 ease-out hover:-translate-y-1',
                            isActive && '-translate-y-1'
                          )}
                        >
                          {/* Snappy Soft Rising Wave Animation */}
                          <div
                            aria-hidden="true"
                            className={cn(
                              'pointer-events-none absolute bottom-0 left-0 right-0 h-1/2 origin-bottom scale-y-0 transform rounded-t-full transition-transform duration-200 ease-out group-hover:scale-y-100',
                              isActive && 'scale-y-100'
                            )}
                            style={{
                              background: `linear-gradient(to top, ${accent}33, transparent)`,
                            }}
                          />

                          {/* Circular Portrait (compact proportional sizing across 2/3/4 column blocks) */}
                          <div
                            className={cn(
                              'relative z-10 h-20 w-20 sm:h-[88px] sm:w-[88px] lg:h-24 lg:w-24 overflow-hidden rounded-full border-[3px] border-[#05070B] bg-white shadow-[0_5px_12px_rgba(5,7,11,0.2)] transition-all duration-200 ease-out group-hover:scale-105',
                              isActive && 'scale-105'
                            )}
                            style={{
                              borderColor: isActive ? accent : '#05070B',
                            }}
                          >
                            {showImage ? (
                              <img
                                src={member.imageSrc}
                                alt={member.name}
                                loading="lazy"
                                onError={() =>
                                  setFailedImages((prev) => ({
                                    ...prev,
                                    [member.id]: true,
                                  }))
                                }
                                className={cn(
                                  'h-full w-full object-cover object-top transition-transform duration-200 ease-out group-hover:scale-105',
                                  isActive && 'scale-105'
                                )}
                              />
                            ) : (
                              <div
                                className={cn(
                                  'flex h-full w-full items-center justify-center transition-transform duration-200 ease-out group-hover:scale-105',
                                  isActive && 'scale-105'
                                )}
                                style={{
                                  background: `radial-gradient(circle at 35% 30%, #FFFFFF 0%, ${accent}24 100%)`,
                                }}
                              >
                                <span
                                  className="text-xl sm:text-2xl font-black tracking-wide"
                                  style={{
                                    fontFamily: 'var(--font-display)',
                                    color: '#05070B',
                                  }}
                                >
                                  {initials}
                                </span>
                              </div>
                            )}
                          </div>

                          {/* Crisp Bold Black Uppercase Name */}
                          <h3
                            title={member.name}
                            className="relative z-10 mt-2.5 flex min-h-[24px] w-full items-center justify-center truncate px-1 text-[11px] sm:text-[12px] font-extrabold uppercase leading-tight tracking-tight text-[#05070B]"
                            style={{
                              fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                              textShadow: 'none',
                            }}
                          >
                            {member.name}
                          </h3>

                          {/* Colored Role Pill Button */}
                          <span
                            className="relative z-10 mt-1 inline-block rounded-md border-2 border-[#05070B] px-2.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider shadow-[2px_2px_0_#05070B]"
                            style={{
                              backgroundColor: accent,
                              color: '#FFFFFF',
                            }}
                          >
                            {member.designation}
                          </span>

                          {/* Snappy Yellow LinkedIn Reveal on Hover or Touch */}
                          <div
                            className={cn(
                              'relative z-10 mt-2 flex gap-2 pointer-events-none translate-y-1 opacity-0 transition-all duration-150 ease-out group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100',
                              isActive &&
                                'pointer-events-auto translate-y-0 opacity-100'
                            )}
                          >
                            {links.map((link, linkIdx) => (
                              <a
                                key={linkIdx}
                                href={link.href}
                                target={
                                  link.href.startsWith('http') ? '_blank' : undefined
                                }
                                rel={
                                  link.href.startsWith('http')
                                    ? 'noopener noreferrer'
                                    : undefined
                                }
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onActionClick?.();
                                }}
                                aria-label={link.label ?? `${member.name} LinkedIn`}
                                className="inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#05070B] bg-[#FFDD00] shadow-[2px_2px_0_#05070B] transition-transform duration-150 hover:scale-110"
                                style={{ color: '#05070B' }}
                              >
                                <link.icon className="h-3.5 w-3.5" />
                              </a>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }
);

TeamSection.displayName = 'TeamSection';
export default TeamSection;
