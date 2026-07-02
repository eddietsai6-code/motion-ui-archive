import { PatternCard } from './PatternCard.jsx';

export function PatternGrid({ patterns, onOpen, onReset }) {
  if (patterns.length === 0) {
    return (
      <div className="empty-state">
        <p className="section-tag">{'{ 没有匹配 }'}</p>
        <h3>当前筛选下没有匹配的模式。</h3>
        <button className="pill-button" type="button" onClick={onReset}>
          重置筛选
        </button>
      </div>
    );
  }

  return (
    <div className="pattern-grid">
      {patterns.map((pattern) => (
        <PatternCard key={pattern.id} pattern={pattern} onOpen={onOpen} />
      ))}
    </div>
  );
}
