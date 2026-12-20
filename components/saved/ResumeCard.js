'use client';

import { useState } from 'react';
import { useApp } from '../AppProvider';
import { TEMPLATES } from '../../data/templates';
import { calculateQuality } from '../../lib/qualityScore';
import ResumePreview from '../templates/ResumePreview';
import { ScoreRing } from '../builder/QualityScore';
import DownloadButton from '../builder/DownloadButton';
import Button from '../ui/Button';

export default function ResumeCard({ resume }) {
  const app = useApp();
  const [renaming, setRenaming] = useState(false);
  const [draft, setDraft] = useState(resume.name);
  const [confirming, setConfirming] = useState(false);
  const { score } = calculateQuality(resume.data);

  function toggleRename() {
    if (renaming) app.renameSaved(resume.id, draft || resume.name);
    setRenaming(!renaming);
  }

  function handleDelete() {
    if (confirming) {
      app.deleteSaved(resume.id);
    } else {
      setConfirming(true);
      setTimeout(() => setConfirming(false), 3000);
    }
  }


  return (
    <div className="card lift" style={{ padding: 14 }}>
      <div
        className="th"
        style={{
          background: 'var(--bg)',
          borderRadius: 12,
          padding: 12,
          display: 'grid',
          placeItems: 'center',
          cursor: 'pointer',
        }}
        onClick={() => app.editSaved(resume)}
      >
        <ResumePreview
          templateIndex={resume.tpl}
          data={resume.data}
          cfg={resume.cfg}
          order={resume.order}
          hidden={resume.hidden}
          scale={0.29}
        />
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          margin: '12px 0 2px',
          gap: 8,
        }}
      >
        {renaming ? (
          <input
            className="in"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && toggleRename()}
          />
        ) : (
          <b>{resume.name}</b>
        )}

        <ScoreRing score={score} small />
      </div>

      <div style={{ color: 'var(--mu)', fontSize: 13, marginBottom: 12 }}>
        {TEMPLATES[resume.tpl].n} · {resume.when}
      </div>

      <div className="row">
        <Button size="sm" onClick={() => app.editSaved(resume)}>
          Edit
        </Button>

        <Button size="sm" variant="s" onClick={() => app.duplicateSaved(resume.id)}>
          Duplicate
        </Button>

        <Button size="sm" variant="s" onClick={toggleRename}>
          {renaming ? 'Done' : 'Rename'}
        </Button>

        <DownloadButton small resume={resume} />

        <Button
          size="sm"
          variant="s"
          style={confirming ? { color: '#c0392b', borderColor: '#c0392b' } : undefined}
          onClick={handleDelete}
        >
          {confirming ? 'Sure?' : 'Delete'}
        </Button>
      </div>

    
    </div>
  );
}