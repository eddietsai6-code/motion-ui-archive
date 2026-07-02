import { AbstractPreview } from './AbstractPreview.jsx';

export function PatternCard({ pattern, onOpen }) {
  const patternTags = [...(pattern.motionTags ?? []), ...(pattern.techTags ?? [])];

  return (
    <article className={`pattern-card accent-${pattern.accent ?? 'green'}`}>
      <AbstractPreview accent={pattern.accent} />
      <div className="pattern-card-body">
        <div className="pattern-card-meta">
          <p className="pattern-category">{pattern.category ?? '未分类'}</p>
          <span>{pattern.difficulty ?? '已收录'}</span>
        </div>
        <h3>{pattern.title}</h3>
        <p>{pattern.summary}</p>
        <div className="card-tags" aria-label={`${pattern.title} 标签`}>
          {patternTags.slice(0, 4).map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <button className="pill-button" type="button" onClick={() => onOpen(pattern)}>
          查看模式
        </button>
      </div>
    </article>
  );
}
