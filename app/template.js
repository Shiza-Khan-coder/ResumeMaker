// Re-mounts on every page change so the fade-in animation plays again.
export default function Template({ children }) {
  return <div className="view">{children}</div>;
}
