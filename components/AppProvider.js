'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { sampleResume } from '../data/sampleResume';
import { DEFAULT_CFG, DEFAULT_ORDER } from '../data/templates';
import { clone } from '../lib/resumeUtils';
import { createSeedResumes, loadSavedResumes, saveSavedResumes } from '../lib/resumeStorage';

const AppContext = createContext(null);
export function useApp() {
  return useContext(AppContext);
}

// Holds the resume being edited, the chosen template and the saved resumes list.
export default function AppProvider({ children }) {
  const router = useRouter();
  const [resume, setResume] = useState(clone(sampleResume));
  const [order, setOrder] = useState([...DEFAULT_ORDER]);
  const [hidden, setHidden] = useState([]);
  const [cfg, setCfg] = useState({ ...DEFAULT_CFG });
  const [tpl, setTpl] = useState(0);
  const [name, setName] = useState('Alex Morgan — Frontend Developer');
  const [curId, setCurId] = useState(null);
  const [saved, setSaved] = useState(createSeedResumes);
  const [atsOnly, setAtsOnly] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const stored = loadSavedResumes();
    if (stored) setSaved(stored);
  }, []);

  function toast(text) {
    setMessage(text);
    setTimeout(() => setMessage(''), 2200);
  }
  function commit(list) {
    setSaved(list);
    saveSavedResumes(list);
  }
  function newResume() {
    setResume(clone(sampleResume));
    setOrder([...DEFAULT_ORDER]);
    setHidden([]);
    setCfg({ ...DEFAULT_CFG });
    setName('Untitled Resume');
    setCurId(null);
    router.push('/builder');
  }
  function chooseTemplate(index) {
    setTpl(index);
    setCfg((c) => ({ ...c, ac: '' }));
    router.push('/builder');
  }
  function saveCurrent() {
    const record = {
      id: curId || Date.now(),
      name,
      tpl,
      data: clone(resume),
      cfg: clone(cfg),
      order: [...order],
      hidden: [...hidden],
      when: 'Edited just now',
    };
    const exists = saved.some((r) => r.id === record.id);
    commit(exists ? saved.map((r) => (r.id === record.id ? record : r)) : [record, ...saved]);
    setCurId(record.id);
    toast('Saved to My Resumes');
  }
  function editSaved(r) {
    setResume(clone(r.data));
    setCfg(clone(r.cfg));
    setOrder([...r.order]);
    setHidden([...r.hidden]);
    setTpl(r.tpl);
    setName(r.name);
    setCurId(r.id);
    router.push('/builder');
  }
  function duplicateSaved(id) {
    const original = saved.find((r) => r.id === id);
    const copy = { ...clone(original), id: Date.now(), name: original.name + ' (copy)', when: 'Edited just now' };
    commit([copy, ...saved]);
    toast('Resume duplicated');
  }
  function deleteSaved(id) {
    commit(saved.filter((r) => r.id !== id));
    toast('Resume deleted');
  }
  function renameSaved(id, newName) {
    commit(saved.map((r) => (r.id === id ? { ...r, name: newName } : r)));
  }

  const value = {
    resume,
    setResume,
    order,
    setOrder,
    hidden,
    setHidden,
    cfg,
    setCfg,
    tpl,
    setTpl,
    name,
    setName,
    saved,
    atsOnly,
    setAtsOnly,
    toast,
    newResume,
    chooseTemplate,
    saveCurrent,
    editSaved,
    duplicateSaved,
    deleteSaved,
    renameSaved,
  };
  return (
    <AppContext.Provider value={value}>
      {children}
      {message && <div className="toast">{message}</div>}
    </AppContext.Provider>
  );
}