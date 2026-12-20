'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useApp } from '../AppProvider';
import { sampleResume } from '../../data/sampleResume';
import { calculateQuality } from '../../lib/qualityScore';
import ResumePreview from '../templates/ResumePreview';
import TemplatePreviewModal from '../templates/TemplatePreviewModal';
import { CheckList, ScoreRing } from '../builder/QualityScore';
import Button from '../ui/Button';

const FEATURES = [
  ['01', '15 distinct templates', 'Different layouts, headers and typography. Switch any time without losing your content.'],
  ['02', 'Live A4 preview', 'Every keystroke updates a realistic page, so you always see what recruiters will see.'],
  ['03', 'Quality checker', 'A score with clear, actionable checks for contact details, skills, summary and impact.'],
  ['04', 'Saved resumes', 'Keep a tailored version per role. Edit, duplicate, rename and download.'],
];
const STRIP = [0, 1, 5, 8, 12, 14, 9, 4];
const ATS_POINTS = [
  'Single-column layouts available',
  'Standard headings like Experience and Education',
  'Real, selectable text only',
  'Common, readable fonts',
];

export default function HomePage() {
  const { newResume, setAtsOnly } = useApp();
  const [previewIndex, setPreviewIndex] = useState(null);
  const { checks, score } = calculateQuality(sampleResume);
  const sampleChecks = checks.slice(0, 2).concat(checks.filter((c) => !c.passed).slice(0, 2));
  return (
    <div className="wrap">
      <section className="hero">
        <div>
          <span className="eye">Resume Maker</span>
          <h1>
            Build a resume that <em>gets noticed.</em>
          </h1>
          <p className="lead">
            Pick from 15 genuinely different templates, edit with a live A4 preview, tune the look, and check your resume quality before you
            download.
          </p>
          <div className="row">
            <Button onClick={newResume}>Create My Resume</Button>
            <Link href="/templates" className="btn s">
              Explore Templates
            </Link>
          </div>
        </div>
        <div className="hv">
          <div style={{ left: 0, top: 40, transform: 'rotate(-6deg)' }}>
            <ResumePreview templateIndex={4} scale={0.32} />
          </div>
          <div style={{ right: 0, top: 0, transform: 'rotate(5deg)' }}>
            <ResumePreview templateIndex={5} scale={0.34} />
          </div>
          <div style={{ left: '25%', top: 70, zIndex: 2, transform: 'rotate(-1deg)' }}>
            <ResumePreview templateIndex={12} scale={0.36} />
          </div>
        </div>
      </section>
      <section className="sec2">
        <span className="eye">Everything in one place</span>
        <h2>A complete resume-building studio</h2>
        <div className="g g4" style={{ marginTop: 20 }}>
          {FEATURES.map(([n, title, text]) => (
            <div className="card lift" key={n}>
              <span className="n">{n}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="sec2" style={{ paddingTop: 0 }}>
        <span className="eye">Templates</span>
        <h2>Designs that look nothing alike</h2>
        <div className="strip">
          {STRIP.map((i) => (
            <div
              key={i}
              className="lift"
              style={{ cursor: 'pointer', boxShadow: '0 10px 26px -12px rgba(60,40,90,.35)', borderRadius: 6, overflow: 'hidden' }}
              onClick={() => setPreviewIndex(i)}
            >
              <ResumePreview templateIndex={i} scale={0.33} />
            </div>
          ))}
        </div>
      </section>
      <section className="sec2 g g2" style={{ alignItems: 'center' }}>
        <div>
          <span className="eye">ATS-focused</span>
          <h2>Built to be read by people and parsers</h2>
          <p className="lead" style={{ fontSize: 16 }}>
            Our ATS-friendly templates use a simple structure, standard section names and real text, which helps applicant tracking systems
            read your resume correctly. No tool can promise a result, but clean structure is a solid start.
          </p>
          <Link href="/templates" className="btn s" onClick={() => setAtsOnly(true)}>
            See ATS-friendly templates
          </Link>
        </div>
        <div className="card">
          {ATS_POINTS.map((x) => (
            <div className="ck p" key={x}>
              <i>✓</i>
              <span>{x}</span>
            </div>
          ))}
        </div>
      </section>
      <section className="sec2 g g2" style={{ alignItems: 'center' }}>
        <div className="card" style={{ display: 'flex', gap: 22, alignItems: 'center', flexWrap: 'wrap' }}>
          <ScoreRing score={score} />
          <div style={{ flex: 1, minWidth: 200 }}>
            <CheckList checks={sampleChecks} />
          </div>
        </div>
        <div>
          <span className="eye">Resume quality score</span>
          <h2>Know what to improve before you apply</h2>
          <p className="lead" style={{ fontSize: 16 }}>
            See a score and specific suggestions for your summary, achievements, keywords and links.
          </p>
        </div>
      </section>
      <div className="band">
        <h2>Your next role starts with a better resume.</h2>
        <p className="lead" style={{ margin: '0 auto 22px' }}>
          Start from a template and have a polished draft in minutes.
        </p>
        <Button onClick={newResume}>Create My Resume</Button>
      </div>
      {previewIndex !== null && <TemplatePreviewModal templateIndex={previewIndex} onClose={() => setPreviewIndex(null)} />}
    </div>
  );
}
