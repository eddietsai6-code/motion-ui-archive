export function FooterStats({ total = 0, categoryCount = 0, tagCount = 0 }) {
  const stats = [
    ['素材记录', total],
    ['分类', categoryCount],
    ['动效标签', tagCount]
  ];

  return (
    <footer className="footer-stats" id="status" aria-label="档案状态">
      <p className="section-tag">{'{ 档案状态 }'}</p>
      <div className="stat-grid">
        {stats.map(([label, value]) => (
          <div className="stat-item" key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </footer>
  );
}
