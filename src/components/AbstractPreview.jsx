const accentClass = (accent) => `preview-art accent-${accent ?? 'green'}`;

export function AbstractPreview({ accent = 'green', variant = 'orbital' }) {
  return (
    <div className={accentClass(accent)} data-variant={variant} aria-hidden="true">
      <span className="preview-ring" />
      <span className="preview-blob" />
      <span className="preview-line" />
    </div>
  );
}
