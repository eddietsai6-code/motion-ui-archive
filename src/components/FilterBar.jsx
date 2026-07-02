export function FilterBar({
  query,
  category,
  selectedTags,
  categories,
  tags,
  resultCount,
  onQueryChange,
  onCategoryChange,
  onToggleTag,
  onReset
}) {
  const hasFilters = query.length > 0 || category !== '全部' || selectedTags.length > 0;
  const resultLabel = `筛到 ${resultCount} 个模式`;

  return (
    <section className="filter-bar" aria-label="模式筛选">
      <label className="search-field">
        <span>搜索档案</span>
        <input
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="首屏、悬停、React..."
        />
      </label>

      <div className="filter-group" id="categories" aria-label="分类">
        {categories.map((item) => (
          <button
            className={`filter-pill ${category === item ? 'active' : ''}`}
            type="button"
            key={item}
            onClick={() => onCategoryChange(item)}
            aria-pressed={category === item}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="filter-group" id="tags" aria-label="标签">
        {tags.map((tag) => {
          const isSelected = selectedTags.includes(tag);

          return (
            <button
              className={`filter-pill tag-pill ${isSelected ? 'active' : ''}`}
              type="button"
              key={tag}
              onClick={() => onToggleTag(tag)}
              aria-pressed={isSelected}
            >
              {tag}
            </button>
          );
        })}
      </div>

      <div className="filter-meta">
        <span>{resultLabel}</span>
        {hasFilters ? (
          <button className="pill-button compact" type="button" onClick={onReset}>
            重置筛选
          </button>
        ) : null}
      </div>
    </section>
  );
}
