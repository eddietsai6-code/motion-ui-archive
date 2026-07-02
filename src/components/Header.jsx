export function Header() {
  return (
    <>
      <div className="announcement-strip">记录动效模式，沉淀 UI 决策。</div>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="动效 UI 档案库首页">
          <span className="wordmark-mark">M</span>
          <span>
            动效 UI 档案库
            <small>可复用交互与界面素材</small>
          </span>
        </a>
        <nav className="nav-links" aria-label="主导航">
          <a href="#patterns">模式</a>
          <a href="#categories">分类</a>
          <a href="#tags">标签</a>
        </nav>
        <a className="pill-button compact" href="#patterns">
          打开档案
        </a>
      </header>
    </>
  );
}
