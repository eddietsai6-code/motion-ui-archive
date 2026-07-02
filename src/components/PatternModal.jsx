import { useEffect } from 'react';
import { AbstractPreview } from './AbstractPreview.jsx';
import { CodeSnippetTabs } from './CodeSnippetTabs.jsx';

export function PatternModal({ pattern, onClose }) {
  useEffect(() => {
    if (!pattern) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [pattern, onClose]);

  if (!pattern) return null;

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <section
        className={`pattern-modal accent-${pattern.accent ?? 'green'}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="pattern-modal-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button className="modal-close" type="button" onClick={onClose} aria-label="关闭模式详情">
          X
        </button>
        <div className="modal-preview">
          <AbstractPreview accent={pattern.accent} />
        </div>
        <div className="modal-content">
          <p className="section-tag">{`{ ${pattern.category ?? '模式'} }`}</p>
          <h2 id="pattern-modal-title">{pattern.title}</h2>
          <p className="modal-summary">{pattern.summary}</p>
          <div className="detail-columns">
            <DetailList title="适用场景" items={pattern.scenario} />
            <DetailList title="复用笔记" items={pattern.reusableNotes} />
            <DetailList title="实现要点" items={pattern.implementation} />
          </div>
          <CodeSnippetTabs snippets={pattern.snippets} />
        </div>
      </section>
    </div>
  );
}

function DetailList({ title, items }) {
  return (
    <div className="detail-list">
      <h3>{title}</h3>
      {items?.length ? (
        <ul>
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : (
        <p className="muted-copy">暂未记录笔记。</p>
      )}
    </div>
  );
}
