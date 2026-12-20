'use client';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '../AppProvider';
import { TEMPLATES } from '../../data/templates';
import { calculateQuality } from '../../lib/qualityScore';
import ResumePreview from '../templates/ResumePreview';
import TemplatePreviewModal from '../templates/TemplatePreviewModal';
import Button from '../ui/Button';
import DownloadButton from './DownloadButton';
import ResumeForm from './ResumeForm';
import SectionManager from './SectionManager';
import CustomizationPanel from './CustomizationPanel';
import QualityScore from './QualityScore';

const TABS = [
  ['content', 'Content'],
  ['sections', 'Sections'],
  ['design', 'Design'],
  ['quality', 'Quality'],
];

export default function ResumeBuilder() {
  const app = useApp();
  const router = useRouter();
  const [tab, setTab] = useState('content');
  const [showPreview, setShowPreview] = useState(false);
  const [width, setWidth] = useState(600);
  const boxRef = useRef(null);

  // Keep the live preview scaled to the available width.
  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const update = () => setWidth(el.clientWidth);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const scale = Math.min(1, (width - 32) / 794);
  const { score } = calculateQuality(app.resume);

  return (
    <>
      <div className="bt">
        <Button size="sm" variant="s" onClick={() => router.push('/saved')}>
          ← Back
        </Button>
        <input className="nm" value={app.name} onChange={(e) => app.setName(e.target.value)} />
        <span className="pill" onClick={() => setTab('quality')}>
          Quality <b>{score}</b>
        </span>
        <Button size="sm" variant="s" onClick={() => setTab('design')}>
          Template: {TEMPLATES[app.tpl].n}
        </Button>
        <Button size="sm" variant="s" onClick={() => setShowPreview(true)}>
          Preview
        </Button>
        <Button size="sm" onClick={app.saveCurrent}>
          Save
        </Button>
        <DownloadButton 
  templateIndex={app.tpl}
  data={app.resume}
  cfg={app.cfg}
  order={app.order}
  hidden={app.hidden}
/>
      </div>
      <div className="bg">
        <div className="ed">
          <div className="tabs">
            {TABS.map(([id, label]) => (
              <button key={id} className={tab === id ? 'on' : ''} onClick={() => setTab(id)}>
                {label}
              </button>
            ))}
          </div>
          {tab === 'content' && <ResumeForm />}
          {tab === 'sections' && <SectionManager />}
          {tab === 'design' && <CustomizationPanel />}
          {tab === 'quality' && <QualityScore resume={app.resume} />}
        </div>
        <div>
          <div className="pvw" ref={boxRef}>
            <ResumePreview templateIndex={app.tpl} data={app.resume} cfg={app.cfg} order={app.order} hidden={app.hidden} scale={scale} />
          </div>
          
        </div>
      </div>
      {showPreview && <TemplatePreviewModal templateIndex={app.tpl} onClose={() => setShowPreview(false)} />}
    </>
  );
}
