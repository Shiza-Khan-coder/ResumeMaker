// A labelled text input or textarea.
export default function Field({ label, value, onChange, multiline, rows = 3 }) {
  return (
    <label className="fl">
      {label ? <span>{label}</span> : null}
      {multiline ? (
        <textarea rows={rows} value={value} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input value={value} onChange={(e) => onChange(e.target.value)} />
      )}
    </label>
  );
}
