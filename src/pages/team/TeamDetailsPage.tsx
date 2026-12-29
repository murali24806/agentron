import React from 'react';
import { ArrowRight, UserCog } from 'lucide-react';
import { TEAM_TIMELINE_MILESTONES, type TeamRecord } from '../../data/adminStore';
import { trackById } from '../../data/tracks';
import { soundEngine } from '../../utils/soundEngine';

interface TeamDetailsPageProps {
  team: TeamRecord;
  onOpenProfile?: () => void;
  onOpenSubmissions?: () => void;
  onOpenTracks?: () => void;
}

type Tone = 'positive' | 'accent' | 'neutral';

export const TeamDetailsPage: React.FC<TeamDetailsPageProps> = ({
  team,
  onOpenProfile,
  onOpenSubmissions,
  onOpenTracks,
}) => {
  const track = trackById(team.trackId);
  const checkedIn = team.checkInStatus === 'Checked In';

  const checklist: Array<{
    label: string;
    detail: string;
    status: string;
    tone: Tone;
    action?: { label: string; onClick?: () => void };
  }> = [
    {
      label: 'Check in at the venue',
      detail: 'Registration desk, Dec 29 from 9:00 AM. Bring college ID cards.',
      status: checkedIn ? 'Done' : 'Pending',
      tone: checkedIn ? 'positive' : 'neutral',
    },
    {
      label: 'Pick track & finalize problem statement',
      detail: track
        ? team.problemStatement
          ? `${track.code} · ${team.problemStatement}`
          : `${track.code} · ${track.title} (select problem statement next)`
        : 'Pick your track and finalize a problem statement.',
      status: team.problemStatementFinalized ? 'Finalized' : track ? 'Draft' : 'To do',
      tone: team.problemStatementFinalized ? 'positive' : 'accent',
      action: team.problemStatementFinalized ? undefined : { label: track ? 'Finalize' : 'Choose', onClick: onOpenTracks },
    },
    {
      label: 'Round 1 · Idea deck',
      detail: 'Submission form · due Dec 29, 6:00 PM',
      status: 'Form',
      tone: 'neutral',
      action: { label: 'Open', onClick: onOpenSubmissions },
    },
    {
      label: 'Round 2 · Final prototype',
      detail: 'Submission form · due Dec 30, 5:00 AM',
      status: 'Form',
      tone: 'neutral',
      action: { label: 'Open', onClick: onOpenSubmissions },
    },
  ];

  const facts = [
    {
      label: 'Track & Problem Statement',
      value: track
        ? team.problemStatement
          ? `${track.code} · ${team.problemStatement}${team.problemStatementFinalized ? ' (Finalized)' : ' (Draft)'}`
          : track.title
        : 'Not picked yet',
    },
    { label: 'Room', value: team.room },
    { label: 'Desk', value: team.desk },
    { label: 'Members', value: `${team.members.length} of 4` },
  ];

  const days = [
    { label: 'Day 1 · Dec 29', items: TEAM_TIMELINE_MILESTONES.filter((m) => m.day === 'Dec 29') },
    { label: 'Day 2 · Dec 30', items: TEAM_TIMELINE_MILESTONES.filter((m) => m.day === 'Dec 30') },
  ];

  return (
    <div className="tp-page">
      <style>{`
        .td-check-row { display: grid; grid-template-columns: minmax(0, 1fr) auto auto; align-items: center; gap: 16px; padding: 14px 24px; }
        .td-check-row + .td-check-row { border-top: 1px solid var(--tp-line); }
        .td-check-action { width: 84px; display: flex; justify-content: flex-end; }
        .td-member { overflow: hidden; display: flex; flex-direction: column; }
        .td-member-art { height: 148px; display: flex; align-items: center; justify-content: center; background: radial-gradient(circle at 50% 62%, rgba(56, 189, 248, 0.24), #0b1730 72%); border-bottom: 3px solid #000; }
        .td-member-art img { max-height: 124px; width: auto; object-fit: contain; }
        .td-member-body { padding: 14px 16px 16px; display: flex; flex-direction: column; gap: 2px; }
        .td-time-row { display: grid; grid-template-columns: 76px minmax(0, 1fr); gap: 12px; padding: 12px 0; }
        .td-time-row + .td-time-row { border-top: 1px solid var(--tp-line); }
        @media (max-width: 640px) {
          .td-check-row { grid-template-columns: minmax(0, 1fr) auto; padding: 14px 16px; }
          .td-check-action { grid-column: 1 / -1; width: auto; justify-content: flex-start; }
          .td-check-action:empty { display: none; }
        }
        @media (max-width: 560px) {
          .td-squad { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
          .td-member-art { height: 112px; }
          .td-member-art img { max-height: 92px; }
          .td-member-body { padding: 12px; }
        }
      `}</style>

      <div className="tp-page-head">
        <div>
          <h1 className="tp-title">{team.teamName}</h1>
          <p className="tp-sub">
            {team.teamCode} · Led by {team.leadName}
          </p>
        </div>
        {onOpenProfile && (
          <button
            type="button"
            className="tp-btn"
            onClick={() => {
              soundEngine.playUiClick();
              onOpenProfile();
            }}
          >
            <UserCog size={16} strokeWidth={1.75} />
            <span>Manage members</span>
          </button>
        )}
      </div>

      <section className="tp-card tp-facts tp-rise" aria-label="Team facts">
        {facts.map((f) => (
          <div key={f.label}>
            <span className="tp-label">{f.label}</span>
            <span className="tp-value">{f.value}</span>
          </div>
        ))}
      </section>

      <section className="tp-section" aria-labelledby="td-checklist">
        <h2 id="td-checklist" className="tp-h2">
          Before the deadlines
        </h2>
        <div className="tp-card">
          {checklist.map((item) => (
            <div key={item.label} className="td-check-row">
              <div style={{ minWidth: 0 }}>
                <div className="tp-value">{item.label}</div>
                <div className="tp-muted">{item.detail}</div>
              </div>
              <span
                className={`tp-pill ${
                  item.tone === 'positive' ? 'is-positive' : item.tone === 'accent' ? 'is-accent' : ''
                }`}
              >
                {item.status}
              </span>
              <div className="td-check-action">
                {item.action?.onClick && (
                  <button
                    type="button"
                    className="tp-btn"
                    onClick={() => {
                      soundEngine.playUiClick();
                      item.action?.onClick?.();
                    }}
                  >
                    <span>{item.action.label}</span>
                    <ArrowRight size={14} strokeWidth={1.75} />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="tp-section" aria-labelledby="td-roster">
        <h2 id="td-roster" className="tp-h2">
          Squad
        </h2>
        <div className="tp-grid-4 td-squad">
          {team.members.map((member, index) => (
            <article
              key={member.id}
              className="tp-card td-member tp-rise"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="td-member-art">
                <img src={member.avatarSrc} alt={member.avengerName} draggable={false} />
              </div>
              <div className="td-member-body">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, minHeight: 24 }}>
                  <span className="tp-meta">{member.avengerName}</span>
                  {member.isLead && <span className="tp-pill is-plain">Lead</span>}
                </div>
                <h3 className="tp-h3">{member.name}</h3>
                <p className="tp-muted">{member.role}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="tp-section" aria-labelledby="td-schedule">
        <h2 id="td-schedule" className="tp-h2">
          Schedule
        </h2>
        <div className="tp-grid-2">
          {days.map((day) => (
            <div key={day.label} className="tp-card tp-pad">
              <div className="tp-label" style={{ marginBottom: 4 }}>
                {day.label}
              </div>
              {day.items.map((m) => (
                <div key={`${m.day}-${m.time}`} className="td-time-row">
                  <span className="tp-meta" style={{ paddingTop: 3, color: 'var(--tp-text-2)' }}>
                    {m.time}
                  </span>
                  <div>
                    <div className="tp-value">{m.title}</div>
                    <p className="tp-muted">{m.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
