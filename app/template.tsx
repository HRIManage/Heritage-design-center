// Re-mounts on every page change, so each page fades in softly.
// Opacity only: a transform here would break fixed and pinned elements.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-fade">{children}</div>;
}
