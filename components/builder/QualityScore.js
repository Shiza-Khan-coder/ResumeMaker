import { calculateQuality } from '../../lib/qualityScore';

export function ScoreRing({ score, small }) {
  return (
    <div className="ring" style={{ '--p': score, ...(small ? { width: 56, height: 56 } : {}) }}>
      <div style={{ position: 'relative', textAlign: 'center' }}>
        <b style={small ? { fontSize: 16 } : undefined}>{score}</b>
        {!small && <small>/ 100</small>}
      </div>
    </div>
  );
}

export function CheckList({ checks }) {
  return checks.map((c, i) => (
    <div className={'ck ' + (c.passed ? 'p' : 'f')} key={i}>
      <i>{c.passed ? '✓' : '!'}</i>
      <span>{c.passed ? c.label : c.tip}</span>
    </div>
  ));
}

export default function QualityScore({ resume }) {
  const { checks, score } = calculateQuality(resume);
  return (
    <>
      <div style={{ display: 'flex', gap: 18, alignItems: 'center', marginBottom: 12 }}>
        <ScoreRing score={score} />
        <div>
          <b className="disp" style={{ fontSize: 20 }}>
            Resume quality score
          </b>
          <div className="hint" style={{ margin: '4px 0 0' }}>
            Based on sections, detail and impact. A guide, not a guarantee.
          </div>
        </div>
      </div>
      <CheckList checks={checks} />
    </>
  );
}
