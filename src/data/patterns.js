export const categories = [
  '全部',
  '按钮',
  '首屏',
  '卡片',
  '弹窗',
  '导航',
  '仪表盘',
  '表单',
  '表格/列表',
  '加载',
  '滚动区块'
];

export const tags = [
  '悬停',
  '微交互',
  '滚动',
  '入场',
  '转场',
  '加载',
  '拖拽',
  '3D',
  'CSS',
  'React',
  'GSAP'
];

export const patterns = [
  {
    id: 'magnetic-cta-button',
    title: '磁吸行动按钮',
    category: '按钮',
    accent: 'orange',
    summary: '带磁吸跟随感的行动按钮，适合首屏转化入口和高优先级操作。',
    scenario: ['品牌首屏', '转化入口'],
    motionTags: ['悬停', '微交互'],
    techTags: ['CSS', 'React'],
    difficulty: '中等',
    reusableNotes: [
      '适合高转化按钮，不适合密集表格操作。',
      '动效幅度控制在按钮尺寸的 8% 到 12%。'
    ],
    implementation: [
      '用 pointer position 计算按钮内部偏移。',
      '使用 transform，避免改动 layout 属性。'
    ],
    snippets: {
      html: '<button class="magnetic-cta">打开档案</button>',
      css: '.magnetic-cta { border: 1px solid #fffce1; border-radius: 100px; background: transparent; color: #fffce1; transform: translate(var(--x, 0), var(--y, 0)); }',
      js: 'button.addEventListener("pointermove", (event) => { const rect = button.getBoundingClientRect(); button.style.setProperty("--x", `${(event.clientX - rect.left - rect.width / 2) * 0.12}px`); });',
      react: 'function MagneticButton({ children }) { return <button className="magnetic-cta">{children}</button>; }'
    }
  },
  {
    id: 'split-type-hero',
    title: '分层标题首屏',
    category: '首屏',
    accent: 'green',
    summary: '超大标题和发光图形组合，用于强视觉首屏和动效品牌入口。',
    scenario: ['作品集首页', 'SaaS 首屏'],
    motionTags: ['入场', '3D'],
    techTags: ['CSS', 'React'],
    difficulty: '中等',
    reusableNotes: [
      '适合需要第一眼建立风格的页面。',
      '标题行数控制在两行以内，避免压住预览图形。'
    ],
    implementation: [
      '使用 staggered CSS animation 处理文字入场。',
      '发光图形只作为视觉锚点，不承载关键信息。'
    ],
    snippets: {
      html: '<section class="hero"><h1>记录动效。<br />复用 UI。</h1></section>',
      css: '.hero h1 { font-size: 96px; line-height: .92; color: #fffce1; }',
      react: 'function HeroTitle() { return <h1>记录动效。<br />复用 UI。</h1>; }'
    }
  },
  {
    id: 'hover-depth-card',
    title: '悬停景深卡片',
    category: '卡片',
    accent: 'pink',
    summary: '无阴影卡片 hover，用边框、位移和颜色制造层次反馈。',
    scenario: ['素材网格', '案例列表'],
    motionTags: ['悬停', '微交互'],
    techTags: ['CSS'],
    difficulty: '入门',
    reusableNotes: [
      '适合暗色内容卡片。',
      '不要叠加阴影，保持平面系统的锐利感。'
    ],
    implementation: [
      'hover 时只改变 transform 与 border-color。',
      '卡片内部标签使用 pill。'
    ],
    snippets: {
      css: '.pattern-card:hover { transform: translateY(-6px); border-color: #fec5fb; }'
    }
  },
  {
    id: 'focus-modal-sheet',
    title: '聚焦详情弹窗',
    category: '弹窗',
    accent: 'violet',
    summary: '用于展示素材详情的深色弹窗，包含预览、复用笔记和代码片段。',
    scenario: ['详情查看', '模式检查器'],
    motionTags: ['转场', '入场'],
    techTags: ['React'],
    difficulty: '中等',
    reusableNotes: [
      '适合单页资料库详情。',
      '需要支持 Escape、遮罩和按钮关闭。'
    ],
    implementation: [
      '打开时锁定背景滚动。',
      '关闭按钮必须清晰可见。'
    ],
    snippets: {
      react: 'function Modal({ open, onClose, children }) { if (!open) return null; return <div role="dialog"><button onClick={onClose}>关闭</button>{children}</div>; }'
    }
  },
  {
    id: 'pill-rail-navigation',
    title: '胶囊导航轨',
    category: '导航',
    accent: 'blue',
    summary: '横向 pill 导航，用于分类入口、快速锚点和轻量跳转。',
    scenario: ['顶部导航', '分类跳转'],
    motionTags: ['悬停'],
    techTags: ['CSS', 'React'],
    difficulty: '入门',
    reusableNotes: [
      '适合少量导航项。',
      '移动端允许横向滚动或自然换行。'
    ],
    implementation: [
      '使用 flex 管理间距。',
      'focus-visible 使用描边保证键盘可见性。'
    ],
    snippets: {
      css: '.nav-rail { display: flex; gap: 8px; overflow-x: auto; }'
    }
  },
  {
    id: 'metric-dashboard-strip',
    title: '数据状态条',
    category: '仪表盘',
    accent: 'lime',
    summary: '用窄统计条展示数量、分类和标签概览，适合作为工具页面状态区。',
    scenario: ['状态栏', '管理摘要'],
    motionTags: ['入场'],
    techTags: ['React'],
    difficulty: '入门',
    reusableNotes: [
      '适合作为页面底部状态区。',
      '数字应短小，避免信息过载。'
    ],
    implementation: [
      '从数据数组派生数量。',
      '保持无卡片嵌套。'
    ],
    snippets: {
      react: 'const total = patterns.length;'
    }
  },
  {
    id: 'floating-label-form',
    title: '上浮标签表单',
    category: '表单',
    accent: 'green',
    summary: '暗色输入框与上浮标签组合，适合搜索、筛选和少量关键输入。',
    scenario: ['搜索输入', '筛选输入'],
    motionTags: ['微交互'],
    techTags: ['CSS'],
    difficulty: '入门',
    reusableNotes: [
      '用于少量关键输入。',
      'label 不要遮挡输入内容。'
    ],
    implementation: [
      'focus 时改变边框和标签位置。',
      '保留可访问 label。'
    ],
    snippets: {
      html: '<label class="field"><span>搜索</span><input /></label>'
    }
  },
  {
    id: 'dense-list-table',
    title: '紧凑资料列表',
    category: '表格/列表',
    accent: 'orange',
    summary: '紧凑列表信息布局，用于素材元数据扫描和重复信息对比。',
    scenario: ['档案元数据', '素材列表'],
    motionTags: ['悬停'],
    techTags: ['CSS'],
    difficulty: '入门',
    reusableNotes: [
      '适合重复信息比较。',
      '移动端转为纵向堆叠行。'
    ],
    implementation: [
      '桌面使用 grid columns。',
      '移动端使用单列布局。'
    ],
    snippets: {
      css: '.dense-row { display: grid; grid-template-columns: 1.5fr 1fr 1fr; }'
    }
  },
  {
    id: 'orbital-loading-mark',
    title: '轨道加载标记',
    category: '加载',
    accent: 'blue',
    summary: '轨道式加载标记，适合暗色创意工具和短等待状态。',
    scenario: ['加载状态', '启动闪屏'],
    motionTags: ['加载', '3D'],
    techTags: ['CSS'],
    difficulty: '中等',
    reusableNotes: [
      '适合短等待。',
      '旋转速度保持克制。'
    ],
    implementation: [
      '使用 pseudo elements 画轨道。',
      'prefers-reduced-motion 下停止旋转。'
    ],
    snippets: {
      css: '.orbital { animation: spin 1.8s linear infinite; } @media (prefers-reduced-motion: reduce) { .orbital { animation: none; } }'
    }
  },
  {
    id: 'scroll-reveal-section',
    title: '滚动显现区块',
    category: '滚动区块',
    accent: 'pink',
    summary: '滚动进入时分段显现的内容区块，用于长页面叙事和案例研究。',
    scenario: ['长页面叙事', '案例研究'],
    motionTags: ['滚动', '入场'],
    techTags: ['CSS', 'GSAP'],
    difficulty: '高级',
    reusableNotes: [
      '适合长页面叙事。',
      '首版可用 CSS fallback，复杂版再接 GSAP。'
    ],
    implementation: [
      '首版用 IntersectionObserver。',
      '后续可替换为 GSAP timeline。'
    ],
    snippets: {
      js: 'const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.target.toggleAttribute("data-visible", entry.isIntersecting)));'
    }
  }
];
