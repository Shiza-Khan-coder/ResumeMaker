'use client';
import { useState } from 'react';
import { useApp } from '../AppProvider';
import { TEMPLATES } from '../../data/templates';
import TemplateCard from './TemplateCard';
import TemplatePreviewModal from './TemplatePreviewModal';

export default function TemplateGallery() {
  const { atsOnly, setAtsOnly, chooseTemplate } = useApp();
  const [previewIndex, setPreviewIndex] = useState(null);
  const indexes = TEMPLATES.map((t, i) => i).filter((i) => !atsOnly || TEMPLATES[i].ats);
  return (
    <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
      <span className="eye">Template gallery</span>
      <h2>Choose your template</h2>
      <p className="lead" style={{ fontSize: 16, marginBottom: 0 }}>
        Fifteen different structures. Your content carries over when you switch.
      </p>
      <div className="chips">
        <button className={'chip' + (atsOnly ? '' : ' on')} onClick={() => setAtsOnly(false)}>
          All 15
        </button>
        <button className={'chip' + (atsOnly ? ' on' : '')} onClick={() => setAtsOnly(true)}>
          ATS-friendly
        </button>
      </div>
      <div className="g" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(250px,1fr))' }}>
        {indexes.map((i) => (
          <TemplateCard key={i} index={i} onPreview={setPreviewIndex} onUse={chooseTemplate} />
        ))}
      </div>
      {previewIndex !== null && <TemplatePreviewModal templateIndex={previewIndex} onClose={() => setPreviewIndex(null)} />}
    </div>
  );
}
