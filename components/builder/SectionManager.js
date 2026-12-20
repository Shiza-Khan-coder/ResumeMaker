'use client';
import { useApp } from '../AppProvider';
import { SECTION_TITLES } from '../../data/templates';
import { moveItem } from '../../lib/resumeUtils';

export default function SectionManager() {
  const { order, setOrder, hidden, setHidden } = useApp();
  const toggle = (id) => setHidden((h) => (h.includes(id) ? h.filter((x) => x !== id) : [...h, id]));
  return (
    <>
      <p className="hint" style={{ marginTop: 0 }}>
        Show, hide and reorder sections. Hidden sections keep their content.
      </p>
      {order.map((id, i) => (
        <div className={'sm1' + (hidden.includes(id) ? ' off' : '')} key={id}>
          <b>{SECTION_TITLES[id]}</b>
          <button className="ib" onClick={() => setOrder(moveItem(order, i, -1))}>
            ↑
          </button>
          <button className="ib" onClick={() => setOrder(moveItem(order, i, 1))}>
            ↓
          </button>
          <button className="ib" title="Show/hide" onClick={() => toggle(id)}>
            {hidden.includes(id) ? '◌' : '●'}
          </button>
        </div>
      ))}
    </>
  );
}
