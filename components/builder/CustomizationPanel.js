'use client';

import { useState } from 'react';
import { useApp } from '../AppProvider';
import { TEMPLATES } from '../../data/templates';

const COLORS = [
  '#7c6fd6',
  '#d1637e',
  '#4f8f7a',
  '#2f4a7d',
  '#d0784f',
  '#333333',
];

const COLOR_SHADES = [
  [
    '#fff0f3', '#ffdce4', '#ffc4d1', '#f5a6b8', '#ec879f',
    '#df6683', '#d1637e', '#b94b68', '#963b55', '#762f45',
  ],
  [
    '#f2efff', '#e6e1fc', '#d6cff7', '#c2b8ef', '#aaa0e6',
    '#9287dc', '#7c6fd6', '#6759c0', '#5145a5', '#3e3487',
  ],
  [
    '#ebfaf3', '#d9f2e6', '#c3e8d5', '#a6d9bf', '#83c5aa',
    '#68ae91', '#4f8f7a', '#417762', '#35614f', '#284b3e',
  ],
  [
    '#eef4fc', '#dce8f7', '#c6d7ed', '#a9bfdf', '#8da8ca',
    '#708fb6', '#2f4a7d', '#263f69', '#203456', '#182941',
  ],
  [
    '#fff4ed', '#fee6d8', '#fbd2bd', '#f4b99b', '#eba07d',
    '#e18a66', '#d0784f', '#b9613d', '#994b30', '#783a27',
  ],
  [
    '#fff9df', '#fff0b8', '#ffe894', '#ffdc66', '#f5ca45',
    '#e6b52f', '#d49d18', '#b98210', '#93690d', '#6f500b',
  ],
  [
    '#f4f4f4', '#e9e9e9', '#d9d9d9', '#c5c5c5', '#adadad',
    '#929292', '#777777', '#5d5d5d', '#454545', '#333333',
  ],
  [
    '#f3eaff', '#e8d8ff', '#d8bfff', '#c6a2f5', '#b084e8',
    '#9968d8', '#8150c5', '#693eaa', '#51318a', '#3d256b',
  ],
];

const FONTS = [
  ['', 'Template'],
  ['sans', 'Sans'],
  ['serif', 'Serif'],
  ['disp', 'Display'],
  ['mono', 'Mono'],
];

const SIZES = [
  [12, 'Small'],
  [13, 'Medium'],
  [14, 'Large'],
];

const SPACINGS = [
  [0.7, 'Compact'],
  [1, 'Normal'],
  [1.4, 'Spacious'],
];

const HEADINGS = [
  ['', 'Template'],
  ['rule', 'Rule'],
  ['caps', 'Caps'],
  ['bar', 'Bar'],
  ['pill', 'Pill'],
  ['dot', 'Dot'],
];

function Choices({ options, value, onPick, wrap }) {
  return (
    <div className="seg" style={wrap ? { flexWrap: 'wrap' } : undefined}>
      {options.map(([v, label]) => (
        <button
          key={label}
          className={value === v ? 'on' : ''}
          onClick={() => onPick(v)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

function ColorPicker({ value, onPick, title, resetColor }) {
  const [open, setOpen] = useState(false);

  function chooseColor(color) {
    onPick(color);
    setOpen(false);
  }

  return (
    <div style={{ position: 'relative' }}>
      <div className="sw">
        {COLORS.map((c) => (
          <button
            key={c}
            type="button"
            className={value === c ? 'on' : ''}
            title={c}
            onClick={() => chooseColor(c)}
            style={{ background: c }}
          />
        ))}

        <button
          type="button"
          title={title}
          onClick={() => setOpen((v) => !v)}
          style={{
            width: 30,
            height: 30,
            borderRadius: '50%',
            border:
              open || (value && !COLORS.includes(value))
                ? '3px solid #f09ab2'
                : '3px solid #fff',
            boxShadow:
              open || (value && !COLORS.includes(value))
                ? '0 0 0 2px #e9a0b5'
                : '0 0 0 1px var(--ln)',
            cursor: 'pointer',
            background:
              value && !COLORS.includes(value)
                ? value
                : 'conic-gradient(#ff4d6d,#7c6fd6,#00b4d8,#4f8f7a,#ffd166,#ff4d6d)',
            padding: 0,
          }}
        />
      </div>

      {open && (
        <div
          style={{
            position: 'absolute',
            top: 42,
            left: 0,
            zIndex: 30,
            width: 285,
            padding: 14,
            background: '#fff',
            border: '1px solid #f0c4d0',
            borderRadius: 16,
            boxShadow: '0 14px 35px rgba(60, 40, 80, 0.18)',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 10,
            }}
          >
            <b style={{ fontSize: 13 }}>{title}</b>

            <button
              type="button"
              onClick={() => setOpen(false)}
              style={{
                border: 0,
                background: 'transparent',
                color: '#b56b82',
                cursor: 'pointer',
                fontSize: 18,
                lineHeight: 1,
              }}
            >
              ×
            </button>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(10, 1fr)',
              gap: 5,
            }}
          >
            {COLOR_SHADES.flat().map((color) => (
              <button
                key={color}
                type="button"
                title={color}
                onClick={() => chooseColor(color)}
                style={{
                  width: 19,
                  height: 19,
                  borderRadius: 6,
                  border:
                    value === color
                      ? '3px solid #d1637e'
                      : '2px solid #fff',
                  background: color,
                  boxShadow: '0 0 0 1px #e5d9dd',
                  cursor: 'pointer',
                  padding: 0,
                }}
              />
            ))}
          </div>

          <div
            style={{
              marginTop: 11,
              paddingTop: 10,
              borderTop: '1px solid #f0e2e6',
              color: '#8a7480',
              fontSize: 11,
            }}
          >
            Pick any shade to apply it instantly.
          </div>

          {resetColor && (
            <button
              type="button"
              onClick={() => {
                onPick('');
                setOpen(false);
              }}
              style={{
                marginTop: 8,
                border: 0,
                background: 'transparent',
                color: '#b56b82',
                fontSize: 11,
                cursor: 'pointer',
                padding: 0,
              }}
            >
              Reset to template colour
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default function CustomizationPanel() {
  const { cfg, setCfg, tpl, setTpl } = useApp();

  const set = (key, value) => {
    setCfg((c) => ({ ...c, [key]: value }));
  };

  return (
    <>
      <div className="h4" style={{ marginTop: 0 }}>
        Template
      </div>

      <label className="fl">
        <select
          value={tpl}
          onChange={(e) => {
            setTpl(Number(e.target.value));
            set('ac', '');
            set('tc', '');
          }}
        >
          {TEMPLATES.map((t, i) => (
            <option key={i} value={i}>
              {t.n}
            </option>
          ))}
        </select>
      </label>

      <div className="h4">Accent colour</div>

      <ColorPicker
        value={cfg.ac}
        onPick={(color) => set('ac', color)}
        title="Choose accent colour"
        resetColor
      />

      <div className="h4">Text colour</div>

      <ColorPicker
        value={cfg.tc || ''}
        onPick={(color) => set('tc', color)}
        title="Choose text colour"
        resetColor
      />

      <div className="h4">Font</div>

      <Choices
        options={FONTS}
        value={cfg.ff}
        onPick={(v) => set('ff', v)}
      />

      <div className="h4">Font size</div>

      <Choices
        options={SIZES}
        value={cfg.fs}
        onPick={(v) => set('fs', v)}
      />

      <div className="h4">Spacing</div>

      <Choices
        options={SPACINGS}
        value={cfg.sp}
        onPick={(v) => set('sp', v)}
      />

      <div className="h4">Heading style</div>

      <Choices
        options={HEADINGS}
        value={cfg.hd}
        onPick={(v) => set('hd', v)}
        wrap
      />
    </>
  );
}