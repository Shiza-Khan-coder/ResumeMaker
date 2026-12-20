import { TEMPLATES } from '../../data/templates';
import Button from '../ui/Button';
import ResumePreview from './ResumePreview';

export default function TemplateCard({ index, onPreview, onUse }) {
  const t = TEMPLATES[index];
  return (
    <div className="card tc lift" style={{ padding: 14 }}>
      <div className="th" onClick={() => onPreview(index)}>
        <ResumePreview templateIndex={index} scale={0.3} />
      </div>
      <h3>
        {t.n}
        {t.ats && <span className="badge">ATS-friendly</span>}
      </h3>
      <p>{t.d}</p>
      <div className="row">
        <Button size="sm" variant="s" onClick={() => onPreview(index)}>
          Preview
        </Button>
        <Button size="sm" onClick={() => onUse(index)}>
          Use Template
        </Button>
      </div>
    </div>
  );
}
