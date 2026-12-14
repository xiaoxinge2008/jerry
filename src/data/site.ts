/**
 * ============================================================
 *  全站唯一的内容文件 —— 你只需要改这一个文件
 * ============================================================
 *
 *  所有【方括号】里的内容都是占位符，是我为了让你看到排版效果
 *  临时放的示例文字，不代表任何真实信息。请把它们换成你自己的。
 *  留空字符串 "" 或空数组 [] 的字段，页面上会自动不渲染。
 */

export const site = {
  /** 浏览器标签、搜索引擎、社交分享里显示的名字 */
  name: 'Jerry',

  /** 一句话身份标签，显示在首屏大标题下方 */
  role: '北京市博雅明悦学校五年级学生',

  /** 首屏主标语。建议 1 行，最多 2 行 */
  tagline:
    '我热爱数学与逻辑思考，参加了 2026 年澳大利亚数学竞赛（AMC），并凭借扎实的功底获得了 Proficiency 能力证书。',

  /** SEO / 分享描述的兜底文案 */
  description:
    'Jerry 的个人主页与作品集：项目、经历和联系方式。',

  /** 语言标记，影响断行和 SEO */
  lang: 'zh-CN',

  /** 首屏右上角的小胶囊标签；不想显示就写成 '' */
  badge: '',

  /** 头像。把图片放进 src/assets/ 后改成对应路径；留 '' 则显示名字首字母 */
  avatar: '',

  /**
   * 首屏身份标签。label 是文字，icon 对应 Icon.astro 里的图标名
   * （code / music / bulb / target / camera / spark / heart / pin …）。
   * 不想要某个就直接删那一行，留成 [] 整行隐藏。
   */
  tags: [
    { label: '逻辑探索者', icon: 'code' },
    { label: '民乐传承者', icon: 'music' },
    { label: '未知挑战者', icon: 'target' },
    { label: '灵感捕捉者', icon: 'bulb' },
    { label: '生活记录者', icon: 'camera' },
  ],

  /** 位置 / 时区，纯展示用；不想显示就写 '' */
  location: '',
} as const;

/* ------------------------------------------------------------
 * 导航（anchor 对应下方每个 section 的 id）
 * ---------------------------------------------------------- */
export const nav = [
  { label: '关于我', href: '#about' },
  { label: '作品集', href: '#work' },
  { label: '联系方式', href: '#contact' },
] as const;

/* ------------------------------------------------------------
 * My Family
 * 内容来自英文作业 PPT，正文保持原样不改写，
 * 只把原文里的全角逗号、多余空格整理了一下。
 * image 字段对应 Family.astro 里的图片映射表。
 * ---------------------------------------------------------- */
export const family = {
  eyebrow: 'My Family',
  title: '我的家人',
  intro: '这是我做的英文小报 My Family，原文照录。',

  cover: { image: 'cover', alt: '和爸爸、哥哥一起的合影' },

  members: [
    {
      en: 'Dad',
      zh: '爸爸',
      image: 'dad',
      alt: '和爸爸一起参加奥林匹克亲子跑',
      text: 'This is my dad, my dad\u2019s work is company manager. He is forty-five years old. He is tall and thin. He likes run, we run together every time. We are very happy!',
      facts: [
        { label: '年龄', value: '45' },
        { label: '工作', value: 'Company manager' },
        { label: '喜欢', value: 'Running' },
      ],
    },
    {
      en: 'Mom',
      zh: '妈妈',
      image: 'mom',
      alt: '妈妈在看展',
      text: 'This is my mom, she is thirty-nine years old. My mother\u2019s job is the financial director of the company, she is tall and kind. I love her very much!',
      facts: [
        { label: '年龄', value: '39' },
        { label: '工作', value: 'Financial director' },
        { label: '特点', value: 'Tall and kind' },
      ],
    },
    {
      en: 'Brother',
      zh: '哥哥',
      image: 'brother',
      alt: '哥哥在打网球',
      text: 'My brother and I are students. My brother helps me with my study. My brother is thirteen years old, his favorite sport is tennis. He also studies very good. He is role model for my studies.',
      facts: [
        { label: '年龄', value: '13' },
        { label: '运动', value: 'Tennis' },
        { label: '对我', value: '帮我学习' },
      ],
    },
  ],

  closing: {
    images: ['us', 'all'],
    alts: ['和哥哥的合影', '新年全家福'],
    en: 'I love my family, thank you!',
    zh: '我爱我家',
  },
};

/* ------------------------------------------------------------
 * 关于我
 * ---------------------------------------------------------- */
export const about = {
  /** 小标题 */
  eyebrow: '关于我',

  /** 段落正文，每行一个字符串，自动变成 <p> */
  paragraphs: [
    '【第一段：你是谁、在做什么方向、几年经验。这里是我放的示例占位文字，请替换。】',
    '【第二段：你关注的技术 / 设计兴趣、工作方式、希望能合作什么类型的事。】',
  ],

  /**
   * 关键数字卡片，最多 4 个，超宽屏一行四个。
   * 没有真实数据就整段删掉，页面会自动隐藏这一栏。
   */
  facts: [] as { value: string; label: string }[],

  /**
   * 技能分组。
   * 注意：这里只放「练过的本事」，爱好放到下面的 hobbies，
   * 两边不要出现同一个词，否则上下两块看起来很重复。
   */
  skills: [
    { group: '音乐', items: ['钢琴'] },
    { group: '运动', items: ['跆拳道黑带'] },
    { group: '益智', items: ['魔方', '数学'] },
  ],

  /**
   * 个人爱好（可选）。写成一行标签，显示在技能面板下方。
   * 当前留空 = 整块不渲染。想恢复只要往里加字符串。
   */
  hobbies: [],
};

/* ------------------------------------------------------------
 * 作品集
 * 每个项目一张卡片。想删掉某个项目直接删整个对象即可。
 * ---------------------------------------------------------- */
export const projects = [
  {
    title: '【示例项目一】',
    summary: '【这个项目解决什么问题、你负责哪部分、有什么结果。两三句话。】',
    period: '【2025 — 至今】',
    tags: ['Astro', 'TypeScript'],
    links: {
      demo: '',
      repo: '',
    },
    featured: true,
  },
  {
    title: '【示例项目二】',
    summary: '【一句话说明。这一条演示的是非精选卡片的样子。】',
    period: '',
    tags: ['【标签】'],
    links: {
      demo: '',
      repo: '',
    },
    featured: false,
  },
  {
    title: '【示例项目三】',
    summary: '【一句话说明。可以再复制一个对象来增加项目。】',
    period: '',
    tags: ['【标签】'],
    links: {
      demo: '',
      repo: '',
    },
    featured: false,
  },
];

/* ------------------------------------------------------------
 * 联系方式
 * email 留 '' 时，按钮会退化成指向社交链接。
 * ---------------------------------------------------------- */
export const contact = {
  email: '93869318@qq.com',
  /** 想在邮件主题里预填的内容，不需要就写 '' */
  subject: '',
  note: '【随便写点什么，例如：通常 24 小时内回复 / 欢迎聊 xxx 方向的合作】',

  /** 社交链接：label 会直接显示在页面上，不用改代码就能加新平台 */
  links: [
    { label: 'GitHub', href: 'https://github.com/xiaoxinge2008' },
    // { label: 'LinkedIn', href: '' },
    // { label: '掘金', href: '' },
    // { label: 'X', href: '' },
  ],

  /** 简历下载：把 pdf 放进 public/ 目录后写文件名，例如 '/resume.pdf' */
  resume: '',
};
