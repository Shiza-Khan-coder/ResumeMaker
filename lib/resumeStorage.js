import { sampleResume } from '../data/sampleResume';
import { DEFAULT_CFG, DEFAULT_ORDER } from '../data/templates';
import { clone } from './resumeUtils';

const STORAGE_KEY = 'resume-maker-saved';

export function loadSavedResumes() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

export function saveSavedResumes(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch (e) {
    // storage unavailable: ignore
  }
}

function makeSeed(id, tpl, jobTitle, when) {
  const data = clone(sampleResume);
  data.title = jobTitle;
  return {
    id,
    name: data.name.split(' ')[0] + ' — ' + jobTitle,
    tpl,
    data,
    cfg: { ...DEFAULT_CFG },
    order: [...DEFAULT_ORDER],
    hidden: [],
    when,
  };
}

// Demo resumes shown the first time the app opens.
export function createSeedResumes() {
  return [
    makeSeed(1, 4, 'Full-Stack Developer', 'Edited 2 hours ago'),
    makeSeed(2, 1, 'Frontend Developer', 'Edited yesterday'),
    makeSeed(3, 12, 'UI Engineer', 'Edited 5 days ago'),
  ];
}
