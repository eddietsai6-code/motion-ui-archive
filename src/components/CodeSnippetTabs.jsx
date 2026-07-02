import { useEffect, useMemo, useState } from 'react';

export function CodeSnippetTabs({ snippets }) {
  const entries = useMemo(() => Object.entries(snippets ?? {}).filter(([, value]) => Boolean(value)), [snippets]);
  const [active, setActive] = useState(entries[0]?.[0] ?? '');
  const activeEntry = entries.find(([key]) => key === active) ?? entries[0];

  useEffect(() => {
    setActive(entries[0]?.[0] ?? '');
  }, [entries]);

  if (entries.length === 0) {
    return <p className="muted-copy">这个模式暂未保存代码片段。</p>;
  }

  return (
    <div className="snippet-tabs">
      <div className="snippet-tab-list" role="tablist" aria-label="代码片段">
        {entries.map(([key]) => (
          <button
            key={key}
            role="tab"
            aria-selected={activeEntry[0] === key}
            className={activeEntry[0] === key ? 'active' : ''}
            type="button"
            onClick={() => setActive(key)}
          >
            {key.toUpperCase()}
          </button>
        ))}
      </div>
      <pre className="code-block">
        <code>{activeEntry[1]}</code>
      </pre>
    </div>
  );
}
