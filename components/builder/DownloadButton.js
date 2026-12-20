'use client';

import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { useApp } from '../AppProvider';
import ResumePreview from '../templates/ResumePreview';
import { exportResumePdf } from '../../lib/pdf';

export default function DownloadButton({
  small,
  resume,
  templateIndex,
  data,
  cfg,
  order,
  hidden,
}) {
  const { name } = useApp();

  const [state, setState] = useState('idle');
  const [showModal, setShowModal] = useState(false);
  const [fileName, setFileName] = useState('');

  function openModal() {
    if (state !== 'idle') return;

    setFileName(resume?.name || name || 'Resume');
    setShowModal(true);
  }

  async function downloadPdf() {
    const finalName = fileName.trim();

    if (!finalName) return;

    let pdfElement = null;
    let root = null;

    try {
      setShowModal(false);
      setState('preparing');

      const finalTemplate = resume?.tpl ?? templateIndex;
      const finalData = resume?.data ?? data;
      const finalCfg = resume?.cfg ?? cfg;
      const finalOrder = resume?.order ?? order;
      const finalHidden = resume?.hidden ?? hidden;

      if (finalTemplate === undefined || finalTemplate === null) {
        throw new Error('Template not found');
      }

      pdfElement = document.createElement('div');

      pdfElement.setAttribute('data-pdf-root', 'true');

      pdfElement.style.position = 'fixed';
      pdfElement.style.left = '0';
      pdfElement.style.top = '0';
      pdfElement.style.width = '794px';
      pdfElement.style.height = '1123px';
      pdfElement.style.overflow = 'hidden';
      pdfElement.style.background = '#ffffff';
      pdfElement.style.visibility = 'visible';
      pdfElement.style.opacity = '1';
      pdfElement.style.pointerEvents = 'none';
      pdfElement.style.zIndex = '-9999';

      document.body.appendChild(pdfElement);

      root = createRoot(pdfElement);

      root.render(
        <ResumePreview
          templateIndex={finalTemplate}
          data={finalData}
          cfg={finalCfg}
          order={finalOrder}
          hidden={finalHidden}
          scale={1}
        />
      );

      await new Promise((resolve) => setTimeout(resolve, 800));

      await exportResumePdf(pdfElement, finalName);

      setState('done');

      setTimeout(() => {
        setState('idle');
      }, 2200);
    } catch (error) {
      console.error('PDF export failed:', error);
      setState('idle');
    } finally {
      if (root) {
        root.unmount();
      }

      if (pdfElement?.parentNode) {
        pdfElement.parentNode.removeChild(pdfElement);
      }
    }
  }

  const labels = {
    idle: small ? 'Download' : 'Download PDF',
    preparing: 'Preparing…',
    done: '✓ Download complete',
  };

  const className = small
    ? 'btn sm s dk'
    : 'btn dk ' + (state === 'done' ? 'ok' : 'a');

  return (
    <>
      <button
        className={className}
        onClick={openModal}
        disabled={state === 'preparing'}
      >
        {labels[state]}
      </button>

      {showModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 99999,
            background: 'rgba(0,0,0,.45)',
            display: 'grid',
            placeItems: 'center',
            padding: 20,
          }}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setShowModal(false);
            }
          }}
        >
          <div
            className="card"
            style={{
              width: '100%',
              maxWidth: 420,
              padding: 24,
              background: 'var(--card, #fff)',
            }}
          >
            <h3 style={{ marginTop: 0, marginBottom: 6 }}>
              Download PDF
            </h3>

            <p
              style={{
                marginTop: 0,
                marginBottom: 16,
                color: 'var(--mu)',
                fontSize: 14,
              }}
            >
              Choose a name for your PDF file.
            </p>

            <input
              className="in"
              autoFocus
              value={fileName}
              onChange={(e) => setFileName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  downloadPdf();
                }

                if (e.key === 'Escape') {
                  setShowModal(false);
                }
              }}
              placeholder="e.g. Shiza-Khan-CV"
              style={{
                width: '100%',
                marginBottom: 18,
              }}
            />

            <div
              style={{
                display: 'flex',
                justifyContent: 'flex-end',
                gap: 8,
              }}
            >
              <button
                className="btn sm s"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>

              <button
                className="btn sm a"
                onClick={downloadPdf}
                disabled={!fileName.trim()}
              >
                Download
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
