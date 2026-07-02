import { useMemo, useState } from 'react';
import { FilterBar } from './components/FilterBar.jsx';
import { FooterStats } from './components/FooterStats.jsx';
import { Header } from './components/Header.jsx';
import { Hero } from './components/Hero.jsx';
import { PatternGrid } from './components/PatternGrid.jsx';
import { PatternModal } from './components/PatternModal.jsx';
import { categories, patterns, tags } from './data/patterns.js';
import { filterPatterns } from './utils/filterPatterns.js';

export default function App() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('全部');
  const [selectedTags, setSelectedTags] = useState([]);
  const [selectedPattern, setSelectedPattern] = useState(null);

  const visiblePatterns = useMemo(
    () => filterPatterns(patterns, { query, category, tags: selectedTags }),
    [query, category, selectedTags]
  );

  const toggleTag = (tag) => {
    setSelectedTags((current) => (current.includes(tag) ? current.filter((item) => item !== tag) : [...current, tag]));
  };

  const resetFilters = () => {
    setQuery('');
    setCategory('全部');
    setSelectedTags([]);
  };

  return (
    <div className="app-shell">
      <Header />
      <main>
        <Hero />
        <section className="archive-section" id="patterns">
          <p className="section-tag">{'{ 动效素材目录 }'}</p>
          <h2>模式档案</h2>
          <FilterBar
            query={query}
            category={category}
            selectedTags={selectedTags}
            categories={categories}
            tags={tags}
            resultCount={visiblePatterns.length}
            onQueryChange={setQuery}
            onCategoryChange={setCategory}
            onToggleTag={toggleTag}
            onReset={resetFilters}
          />
          <PatternGrid patterns={visiblePatterns} onOpen={setSelectedPattern} onReset={resetFilters} />
        </section>
      </main>
      <FooterStats total={patterns.length} categoryCount={categories.length - 1} tagCount={tags.length} />
      <PatternModal pattern={selectedPattern} onClose={() => setSelectedPattern(null)} />
    </div>
  );
}
