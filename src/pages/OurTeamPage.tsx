import React, { useMemo } from 'react';
import { ArrowLeft, Linkedin } from 'lucide-react';
import {
  TeamSection,
  type TeamSectionBlock,
} from '../components/ui/team-section-1';
import { TEAM_BLOCKS } from '../data/teamMembers';
import { soundEngine } from '../utils/soundEngine';

interface OurTeamPageProps {
  onBackHome: () => void;
}

export const OurTeamPage: React.FC<OurTeamPageProps> = ({ onBackHome }) => {
  const blocks: TeamSectionBlock[] = useMemo(
    () =>
      TEAM_BLOCKS.map((block) => ({
        id: block.id,
        title: block.title,
        span: block.span,
        sheetBg: block.theme.sheetBg,
        titlePillBg: block.theme.titlePillBg,
        titlePillText: block.theme.titlePillText,
        members: block.members.map((member) => ({
          id: member.id,
          name: member.name,
          designation: member.role,
          initials: member.initials,
          accent: member.accent,
          imageSrc: member.photoSrc ?? '',
          socialLinks: [
            {
              icon: Linkedin,
              href: member.linkedinUrl,
              label: `${member.name} LinkedIn`,
            },
          ],
        })),
      })),
    []
  );

  return (
    <div
      id="our-team-view"
      className="section-shell"
      style={{
        minHeight: 'calc(100vh - var(--nav-height))',
        paddingTop: 'clamp(1.2rem, 2.5vw, 1.8rem)',
        paddingBottom: 'clamp(3.5rem, 6vw, 5rem)',
        position: 'relative',
      }}
    >
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <button
          type="button"
          onClick={() => {
            soundEngine.playUiClick();
            onBackHome();
          }}
          onMouseEnter={() => soundEngine.playUiHover()}
          className="inline-flex items-center gap-2 rounded-full bg-[#0F1D3A]/90 px-4 py-2 text-xs font-bold uppercase tracking-wider text-sky-200 border border-sky-300/35 shadow-md hover:border-yellow-400 hover:text-yellow-300 transition-colors cursor-pointer"
        >
          <ArrowLeft size={14} strokeWidth={2.4} />
          <span>Back to Home</span>
        </button>
      </div>

      <div style={{ position: 'relative', zIndex: 2 }}>
        <TeamSection
          eyebrow="O U R"
          title="ORGANISING CREW"
          blocks={blocks}
          onCardHover={() => soundEngine.playUiHover()}
          onActionClick={() => soundEngine.playUiClick()}
        />
      </div>
    </div>
  );
};
