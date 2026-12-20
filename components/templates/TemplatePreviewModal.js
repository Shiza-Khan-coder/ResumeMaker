'use client';
import { useApp } from '../AppProvider';
import { TEMPLATES } from '../../data/templates';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import ResumePreview from './ResumePreview';

export default function TemplatePreviewModal({ templateIndex, onClose }) {
  const { resume, chooseTemplate } = useApp();
  const t = TEMPLATES[templateIndex];
  let scale = 0.6;
  if (typeof window !== 'undefined') {
    scale = Math.max(0.3, Math.min(0.8, (window.innerHeight - 130) / 1123, (window.innerWidth - 60) / 794));
    if (window.innerWidth < 900) scale = Math.min(scale, (window.innerWidth - 90) / 794);
  }
  return (
    <Modal onClose={onClose}>
      <ResumePreview templateIndex={templateIndex} data={resume} scale={scale} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <span className="eye">Template preview</span>
        <h2 style={{ margin: 0 }}>{t.n}</h2>
        {t.ats && (
          <span className="badge" style={{ alignSelf: 'flex-start' }}>
            ATS-friendly
          </span>
        )}
        <p style={{ color: 'var(--mu)', margin: 0 }}>{t.d}</p>
        <div className="row" style={{ marginTop: 'auto' }}>
          <Button
            onClick={() => {
              onClose();
              chooseTemplate(templateIndex);
            }}
          >
            Use This Template
          </Button>
          <Button variant="s" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </Modal>
  );
}
