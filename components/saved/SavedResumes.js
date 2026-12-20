'use client';
import { useApp } from '../AppProvider';
import Button from '../ui/Button';
import ResumeCard from './ResumeCard';

export default function SavedResumes() {
  const { saved, newResume } = useApp();
  return (
    <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
      <div className="row" style={{ justifyContent: 'space-between', alignItems: 'end', marginBottom: 20 }}>
        <div>
          <span className="eye">My Resumes</span>
          <h2 style={{ marginBottom: 0 }}>Saved resumes</h2>
        </div>
        <Button onClick={newResume}>+ New Resume</Button>
      </div>
      {saved.length > 0 ? (
        <div className="sv">
          {saved.map((r) => (
            <ResumeCard key={r.id} resume={r} />
          ))}
        </div>
      ) : (
        <div className="empty">
          <h2>No resumes yet</h2>
          <p className="lead" style={{ margin: '0 auto 20px' }}>
            Start from a template and your drafts will appear here.
          </p>
          <Button onClick={newResume}>Create My Resume</Button>
        </div>
      )}
    </div>
  );
}
