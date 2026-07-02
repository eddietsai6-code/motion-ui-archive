import { describe, expect, it } from 'vitest';
import { patterns } from '../data/patterns.js';
import { filterPatterns } from './filterPatterns.js';

describe('filterPatterns', () => {
  it('matches search text across title and summary', () => {
    const result = filterPatterns(patterns, { query: '磁吸', category: '全部', tags: [] });

    expect(result.map((pattern) => pattern.id)).toEqual(['magnetic-cta-button']);
  });

  it('matches search text across scenarios and tags', () => {
    const result = filterPatterns(patterns, { query: '案例研究', category: '全部', tags: [] });

    expect(result.map((pattern) => pattern.id)).toEqual(['scroll-reveal-section']);
  });

  it('filters by category', () => {
    const result = filterPatterns(patterns, { query: '', category: '弹窗', tags: [] });

    expect(result).toHaveLength(1);
    expect(result[0].title).toBe('聚焦详情弹窗');
  });

  it('requires all selected tags', () => {
    const result = filterPatterns(patterns, { query: '', category: '全部', tags: ['CSS', '悬停'] });

    expect(result.every((pattern) => [...pattern.motionTags, ...pattern.techTags].includes('CSS'))).toBe(true);
    expect(result.every((pattern) => [...pattern.motionTags, ...pattern.techTags].includes('悬停'))).toBe(true);
  });

  it('combines query, category, and tags', () => {
    const result = filterPatterns(patterns, { query: '首屏', category: '按钮', tags: ['React'] });

    expect(result.map((pattern) => pattern.id)).toEqual(['magnetic-cta-button']);
  });
});
