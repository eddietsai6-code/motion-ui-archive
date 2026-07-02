import { AbstractPreview } from './AbstractPreview.jsx';

export function Hero() {
  return (
    <section className="hero-section" id="top">
      <div className="hero-copy">
        <p className="section-tag">{'{ 动效素材库 }'}</p>
        <h1>
          记录<span>动效。</span>
          <br />
          复用 UI。
        </h1>
        <p className="hero-description">
          [ 把用过的交互模式、视觉判断和前端动效笔记沉淀成一个可搜索、可复用的个人档案库。 ]
        </p>
        <div className="hero-actions">
          <a className="pill-button" href="#patterns">
            打开档案
          </a>
          <a className="text-link" href="#status">
            查看状态
          </a>
        </div>
      </div>
      <AbstractPreview accent="green" variant="hero" />
    </section>
  );
}
