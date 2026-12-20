import { lines, splitList } from './resumeUtils';

// Simple rule-based score. Replace with real analysis later.
export function calculateQuality(resume) {
  const bullets = resume.exp.flatMap((e) => lines(e.bul));
  const checks = [
    {
      label: 'Contact information complete',
      passed: Boolean(resume.email && resume.phone && resume.loc),
      points: 15,
      tip: 'Add email, phone and location',
    },
    {
      label: 'Skills section included',
      passed: splitList(resume.skills).length >= 5,
      points: 15,
      tip: 'List at least five relevant skills',
    },
    { label: 'Education included', passed: lines(resume.edu).length > 0, points: 15, tip: 'Add your education' },
    { label: 'Experience included', passed: resume.exp.length > 0, points: 20, tip: 'Add at least one experience entry' },
    {
      label: 'Professional summary has enough detail',
      passed: resume.summary.length >= 160,
      points: 15,
      tip: 'Professional summary is too short',
    },
    {
      label: 'Measurable achievements included',
      passed: bullets.filter((b) => /\d/.test(b)).length >= 3,
      points: 10,
      tip: 'Add measurable achievements with numbers',
    },
    { label: 'LinkedIn or GitHub linked', passed: Boolean(resume.li || resume.gh), points: 10, tip: 'Consider adding GitHub or LinkedIn' },
  ];
  const score = checks.reduce((total, c) => total + (c.passed ? c.points : 0), 0);
  return { checks, score };
}
