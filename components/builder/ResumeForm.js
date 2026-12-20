'use client';
import { useApp } from '../AppProvider';
import { moveItem } from '../../lib/resumeUtils';
import Field from '../ui/Field';
import Button from '../ui/Button';

const PERSONAL = [
  ['Full name', 'name'],
  ['Professional title', 'title'],
  ['Email', 'email'],
  ['Phone', 'phone'],
  ['Location', 'loc'],
  ['Website', 'web'],
  ['LinkedIn', 'li'],
  ['GitHub', 'gh'],
];
const LISTS = [
  ['edu', 'Education', 'Degree | Institution | Years'],
  ['projects', 'Projects', 'Name | Description | Technologies'],
  ['certs', 'Certifications', 'Certificate | Year'],
  ['langs', 'Languages', 'Language | Level'],
  ['ach', 'Achievements', 'One per line'],
  ['int', 'Interests', 'Comma separated'],
];

export default function ResumeForm() {
  const { resume, setResume } = useApp();
  const setField = (key, value) => setResume((r) => ({ ...r, [key]: value }));
  const setExp = (i, key, value) => setResume((r) => ({ ...r, exp: r.exp.map((e, n) => (n === i ? { ...e, [key]: value } : e)) }));
  const moveExp = (i, dir) => setResume((r) => ({ ...r, exp: moveItem(r.exp, i, dir) }));
  const removeExp = (i) => setResume((r) => ({ ...r, exp: r.exp.filter((e, n) => n !== i) }));
  const addExp = () =>
    setResume((r) => ({
      ...r,
      exp: [...r.exp, { role: 'New role', co: 'Company', dates: '2024 – Present', bul: 'Describe a result with a number' }],
    }));

  return (
    <>
      <div className="h4" style={{ marginTop: 0 }}>
        Personal information
      </div>
      <div className="f2">
        {PERSONAL.map(([label, key]) => (
          <Field key={key} label={label} value={resume[key]} onChange={(v) => setField(key, v)} />
        ))}
      </div>
      <label className="fl" style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <input type="checkbox" style={{ width: 'auto' }} checked={resume.photo} onChange={(e) => setField('photo', e.target.checked)} />
        <span style={{ margin: 0 }}>Show profile photo placeholder</span>
      </label>
      <div className="h4">Professional summary</div>
      <Field label="Summary" multiline value={resume.summary} onChange={(v) => setField('summary', v)} />
      <div className="h4">Experience</div>
      {resume.exp.map((e, i) => (
        <div className="ent" key={i}>
          <div className="tb">
            <button className="ib" title="Move up" onClick={() => moveExp(i, -1)}>
              ↑
            </button>
            <button className="ib" title="Move down" onClick={() => moveExp(i, 1)}>
              ↓
            </button>
            <button className="ib" title="Remove" onClick={() => removeExp(i)}>
              ✕
            </button>
          </div>
          <div className="f2">
            <Field label="Job title" value={e.role} onChange={(v) => setExp(i, 'role', v)} />
            <Field label="Company" value={e.co} onChange={(v) => setExp(i, 'co', v)} />
          </div>
          <Field label="Dates" value={e.dates} onChange={(v) => setExp(i, 'dates', v)} />
          <Field label="Bullet points (one per line)" multiline value={e.bul} onChange={(v) => setExp(i, 'bul', v)} />
        </div>
      ))}
      <Button size="sm" variant="s" onClick={addExp}>
        + Add experience
      </Button>
      {LISTS.map(([key, title, hint]) => (
        <div key={key}>
          <div className="h4">{title}</div>
          <p className="hint">{hint}</p>
          <Field multiline value={resume[key]} onChange={(v) => setField(key, v)} />
        </div>
      ))}
      <div className="h4">Skills</div>
      <p className="hint">Comma separated</p>
      <Field multiline value={resume.skills} onChange={(v) => setField('skills', v)} />
    </>
  );
}
