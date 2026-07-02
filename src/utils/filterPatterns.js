const normalize = (value) => String(value ?? '').trim().toLowerCase();

const searchableText = (pattern) =>
  [
    pattern.title,
    pattern.summary,
    pattern.category,
    ...(pattern.scenario ?? []),
    ...(pattern.motionTags ?? []),
    ...(pattern.techTags ?? [])
  ]
    .map(normalize)
    .join(' ');

export function filterPatterns(patterns, filters = {}) {
  const query = normalize(filters.query);
  const category = filters.category ?? '全部';
  const selectedTags = filters.tags ?? [];

  return patterns.filter((pattern) => {
    const matchesQuery = query.length === 0 || searchableText(pattern).includes(query);
    const matchesCategory = category === '全部' || pattern.category === category;
    const allTags = new Set([...(pattern.motionTags ?? []), ...(pattern.techTags ?? [])]);
    const matchesTags = selectedTags.every((tag) => allTags.has(tag));

    return matchesQuery && matchesCategory && matchesTags;
  });
}
