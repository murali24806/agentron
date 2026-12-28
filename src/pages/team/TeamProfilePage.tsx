import React, { useEffect, useState } from 'react';
import { CheckCircle2, Pencil, ShieldAlert } from 'lucide-react';
import { updateTeammateNames, type TeamRecord } from '../../data/adminStore';
import { trackById } from '../../data/tracks';
import { soundEngine } from '../../utils/soundEngine';

interface TeamProfilePageProps {
  team: TeamRecord;
}

const namesOf = (team: TeamRecord) => {
  const map: Record<string, string> = {};
  team.members.forEach((m) => {
    map[m.id] = m.name;
  });
  return map;
};

export const TeamProfilePage: React.FC<TeamProfilePageProps> = ({ team }) => {
  const [isEditingNames, setIsEditingNames] = useState(false);
  const [draftNames, setDraftNames] = useState<Record<string, string>>({});
  const [editError, setEditError] = useState<string | null>(null);
  const [saveBanner, setSaveBanner] = useState<string | null>(null);

  useEffect(() => {
    setDraftNames(namesOf(team));
  }, [team]);

  const handleStartEdit = () => {
    soundEngine.playUiClick();
    setDraftNames(namesOf(team));
    setEditError(null);
    setSaveBanner(null);
    setIsEditingNames(true);
  };

  const handleCancelEdit = () => {
    soundEngine.playUiClick();
    setDraftNames(namesOf(team));
    setEditError(null);
    setIsEditingNames(false);
  };

  const handleSaveNames = async () => {
    soundEngine.playUiClick();
    const result = await updateTeammateNames(team.teamCode, draftNames);
    if (!result.ok) {
      setEditError(result.error);
      return;
    }
    setEditError(null);
    setIsEditingNames(false);
    setSaveBanner('Names saved.');
    window.setTimeout(() => setSaveBanner(null), 3200);
  };

  const facts = [
    { label: 'Team', value: team.teamName },
    { label: 'Team code', value: team.teamCode },
    { label: 'Lead email', value: team.leadEmail },
    { label: 'Track', value: trackById(team.trackId)?.title ?? 'Not picked yet' },
    { label: 'Room', value: team.room },
    { label: 'Desk', value: team.desk },
  ];

  return (
    <div className="tp-page">
      <style>{`
        .tpr-facts { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px 24px; }
        .tpr-facts .tp-value { overflow-wrap: anywhere; }
        .tpr-row { display: grid; grid-template-columns: 56px minmax(0, 1fr) auto; align-items: center; gap: 16px; padding: 14px 24px; }
        .tpr-row + .tpr-row { border-top: 1px solid var(--tp-line); }
        .tpr-avatar { width: 56px; height: 56px; border-radius: 10px; background: radial-gradient(circle at 50% 60%, rgba(56, 189, 248, 0.24), #0b1730 72%); border: 2px solid #000; display: flex; align-items: center; justify-content: center; }
        .tpr-avatar img { max-height: 46px; width: auto; object-fit: contain; }
        @media (max-width: 720px) { .tpr-facts { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
        @media (max-width: 640px) { .tpr-row { padding: 12px 16px; grid-template-columns: 48px minmax(0, 1fr); } .tpr-row > :last-child:not(:nth-child(2)) { grid-column: 2; } }
      `}</style>

      <div className="tp-page-head">
        <div>
          <h1 className="tp-title">{team.leadName}</h1>
          <p className="tp-sub">Team lead · {team.teamName}</p>
        </div>
        <span className={`tp-pill ${team.checkInStatus === 'Checked In' ? 'is-positive' : ''}`}>
          {team.checkInStatus === 'Checked In' ? 'Checked in' : 'Not checked in yet'}
        </span>
      </div>

      <section className="tp-card tp-pad tp-rise" aria-label="Team information">
        <div className="tpr-facts">
          {facts.map((f) => (
            <div key={f.label} style={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
              <span className="tp-label">{f.label}</span>
              <span className="tp-value">{f.value}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="tp-section" aria-labelledby="tpr-members">
        <div className="tp-section-head">
          <div>
            <h2 id="tpr-members" className="tp-h2">
              Members
            </h2>
            <p className="tp-muted">You can rename teammates, up to 40 characters. Your own name stays fixed.</p>
          </div>
          {!isEditingNames ? (
            <button type="button" className="tp-btn" onClick={handleStartEdit}>
              <Pencil size={14} strokeWidth={1.75} />
              <span>Edit names</span>
            </button>
          ) : (
            <div style={{ display: 'flex', gap: 8 }}>
              <button type="button" className="tp-btn is-ghost" onClick={handleCancelEdit}>
                Cancel
              </button>
              <button type="button" className="tp-btn is-primary" onClick={handleSaveNames}>
                Save names
              </button>
            </div>
          )}
        </div>

        {editError && (
          <div role="alert" className="tp-notice is-negative">
            <ShieldAlert size={16} />
            <span>{editError}</span>
          </div>
        )}
        {saveBanner && (
          <div role="status" className="tp-notice is-positive">
            <CheckCircle2 size={16} />
            <span>{saveBanner}</span>
          </div>
        )}

        <div className="tp-card">
          {team.members.map((member, index) => {
            const draftVal = draftNames[member.id] ?? member.name;
            const empty = !draftVal.trim();
            return (
              <div key={member.id} className="tpr-row">
                <div className="tpr-avatar">
                  <img src={member.avatarSrc} alt={member.avengerName} draggable={false} />
                </div>
                {isEditingNames && !member.isLead ? (
                  <div className="tp-field" style={{ gap: 4 }}>
                    <input
                      type="text"
                      className="tp-input"
                      value={draftVal}
                      maxLength={40}
                      aria-invalid={empty}
                      aria-label={`Name for teammate ${index + 1}`}
                      onChange={(e) => {
                        const val = e.target.value;
                        setDraftNames((prev) => ({ ...prev, [member.id]: val }));
                        if (editError) setEditError(null);
                      }}
                    />
                    <div className="tp-field-row">
                      <span className="tp-meta" style={{ color: empty ? '#f2777b' : undefined }}>
                        {empty ? 'Name required' : member.role}
                      </span>
                      <span className="tp-meta">{draftVal.trim().length}/40</span>
                    </div>
                  </div>
                ) : (
                  <div style={{ minWidth: 0 }}>
                    <div className="tp-value">{member.name}</div>
                    <div className="tp-muted">{member.role}</div>
                  </div>
                )}
                <span className="tp-meta">{member.isLead ? 'Lead' : member.avengerName}</span>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
