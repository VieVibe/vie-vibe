export interface ProjectDecision {
  text: string
  href?: string
}

export type ProjectStatus = 'building' | 'live' | 'validated-iterating' | 'paused'
export type LogEntryType = 'feature' | 'fix' | 'milestone' | 'decision'

export interface ProjectLogEntry {
  date: string
  title: string
  detail?: string
  type: LogEntryType
  tech: string[]
  article?: string
  link?: string
  image?: string
}

export interface ProjectCapability {
  title: string
  description: string
  image?: string
}

export interface ProjectFact {
  term: string
  text: string
}

export interface ProjectFlow {
  title: string
  steps: string[]
}

export interface ProjectMedia {
  src: string
  alt: string
  caption: string
  width: number
  height: number
}

export interface Project {
  name: string
  slug?: string
  status: ProjectStatus
  description: string
  proposition: string
  updatedAt: string
  image?: string
  tags: string[]
  featured: boolean
  cover?: ProjectMedia
  coverPhoto?: ProjectMedia
  capabilities?: ProjectCapability[]
  media?: ProjectMedia[]
  github?: string
  demo?: string
  download?: string
  decisions?: ProjectDecision[]
  log?: ProjectLogEntry[]
  overview?: ProjectFact[]
  flows?: ProjectFlow[]
  architecture?: string
  validation?: string[]
}

export const projectStatusLabel = {
  building: '开发中',
  live: '已上线',
  'validated-iterating': 'V1 已验收 · 持续迭代',
  paused: '已暂停',
} as const satisfies Record<ProjectStatus, string>

const galleryWorkspace: ProjectMedia = {
  src: '/images/projects/generated/gallery-workspace.webp',
  alt: '相册创作工作区的 AI 生成示意图，展示照片整理与分享面板',
  caption: '创作者工作区 · AI 生成示意',
  width: 1672,
  height: 940,
}

export const projectsSource: Project[] = [
  {
    name: '轻启 Glint',
    slug: 'glint',
    status: 'building',
    description:
      'Windows 应用启动器与文件预览工具。按 Alt+Space 用中文、拼音或别名找应用，按 Space 预览文件。v0.3.4 为搜索和预览窗口加入可调的液态玻璃外观。',
    proposition: '用键盘打开应用，按空格预览文件。',
    updatedAt: '2026-12-14',
    tags: ['C#', '.NET 10', 'WPF', 'TinyPinyin', 'Windows'],
    featured: false,
    cover: {
      src: '/images/projects/generated/glint-launcher.webp',
      alt: 'Glint 搜索启动器的 AI 生成示意图，输入 jsb 后显示记事本',
      caption: 'Windows 应用启动器与文件预览 · AI 生成示意',
      width: 1672,
      height: 941,
    },
    github: 'https://github.com/VieVibe/Glint',
    download: '/downloads/glint/Glint-win-x64.zip',
    overview: [
      { term: '出发点', text: '减少在开始菜单和桌面中寻找应用的操作，让中文、拼音和习惯用语都能成为启动入口。' },
      { term: '适合谁', text: '希望用键盘快速打开应用的 Windows x64 用户，也支持手动添加不在开始菜单中的便携应用。' },
      { term: '交付范围', text: '提供自带 .NET 运行时的 Windows x64 便携版。下载 ZIP 后完整解压，运行 Glint.exe；移动时保留整个文件夹，开启开机启动后请保持路径稳定。' },
      { term: '源码与许可', text: '自有代码、文档与图标采用 MIT 许可证。第三方组件适用各自的许可证，详见源码仓库。' },
    ],
    flows: [
      {
        title: '从搜索到启动',
        steps: [
          '下载 Windows x64 便携版，完整解压后运行 Glint.exe',
          '按 Alt+Space 唤出，输入微信、weixin、wx 或 WeChat 等名称',
          '用方向键选择并按 Enter 启动，或按 Alt+1 至 Alt+8 直接打开对应结果',
          '按 Esc、再次按唤出快捷键或点击其他窗口收起，从托盘菜单退出',
        ],
      },
      {
        title: '按自己的习惯整理',
        steps: [
          '选中应用后按 Ctrl+D 固定或取消固定，按 Ctrl+E 编辑自定义搜索别名',
          '用逗号或换行分隔多个别名，按 Ctrl+Enter 保存，留空可清除',
          '按 F2 打开设置，添加便携应用、修改快捷键或选择开机启动；开机启动默认关闭',
          '按 F5 手动刷新索引，更新软件前先从托盘退出旧版，再替换程序文件',
        ],
      },
    ],
    capabilities: [
      { title: '中文、拼音与别名搜索', description: '支持中文、英文、全拼、首字母、内置别名与自定义别名。精确名称优先，自定义精确别名优于内置别名；拼音采用单字读音，多音字可通过自定义别名补充。' },
      { title: '键盘启动与常用排序', description: '方向键、回车与数字快捷键完成启动，固定应用在相关性相同时优先，使用频率参与排序。支持全局快捷键唤出、托盘常驻与重复运行唤出已有实例。' },
      { title: '自动更新应用索引', description: '从开始菜单和 Windows 应用列表建立索引，支持手动补充便携应用。开始菜单变化后合并刷新请求，每十分钟补充刷新；刷新保留搜索词与仍在结果中的选中项。' },
      { title: '本地设置与系统集成', description: '设置、使用次数、固定应用和别名保存在本机，兼容旧版设置。提供两种唤出快捷键和开机启动开关，快捷键注册失败时明确提示，窗口按屏幕缩放和可用区域限制大小。' },
      { title: '可调的窗口外观', description: '可调整液态玻璃的透明度和磨砂强度，设置同步应用到搜索和文件预览窗口。' },
      { title: 'Space 快速预览', description: '在资源管理器或桌面选中文件后按空格。支持 Markdown 排版与源码切换、Excel 只读单元格与工作表切换，以及图片、视频、PDF 和源码预览。直接滚动浏览，按住 Shift 滚动缩放。' },
    ],
    architecture:
      'C# / .NET 10 / WPF 构建 Windows x64 桌面应用。Glint.Core 承载应用目录、匹配与排序，避免依赖界面框架；Glint.App 负责窗口、全局快捷键、托盘与系统集成。TinyPinyin 提供拼音转换，输入时只匹配内存索引；目录变化延迟 1.5 秒合并刷新，图标提取共享任务并限制为最多两路并发。PowerShell 脚本与 GitHub Actions 完成检查、自带运行时的便携包构建和发布。',
    validation: [
      'v0.3.3 发布记录确认滚轮操作和 Excel 预览检查通过。连续 100 次预览的句柄增长检查在记录所用的 Windows 环境中超出阈值，修改前亦可复现。',
      '项目开发状态记录包含 43 项自动检查，覆盖搜索匹配、排序、别名、设置迁移、真实 Windows 快捷方式解析与去重、文件变化刷新和窗口边界计算。',
      '已记录的运行验证包括中文及拼音首字母搜索、回车启动、全局快捷键唤出与聚焦、Esc 收起、单实例唤出、正常退出，以及固定操作和别名编辑窗口聚焦。',
      'v0.1.1 发布记录确认 43 项自动检查通过，发布包完成启动及压缩包完整性检查；当前版本尚未进行代码签名。',
      '纯搜索耗时检查使用 2000 条模拟应用，结果依设备而异，不包含界面、唤出或磁盘扫描耗时，因此不作为完整启动性能承诺。',
      '仍待验证：别名编辑完整保存与取消流程、不同中文输入法、多屏混合 DPI 真实设备、商店应用与特殊快捷方式、开机登录、快捷键冲突和长期常驻资源占用。',
    ],
    log: [
      {
        date: '2026-12-14', title: '发布 v0.3.4，加入液态玻璃外观',
        detail: '搜索和文件预览窗口支持调整透明度和磨砂强度。搜索窗加入唤出和收起动效，顶部胶囊跟随选中的应用，点击胶囊或按回车即可启动。应用图标更新为薄荷色。',
        type: 'milestone', tech: ['WPF', 'Windows'],
        link: 'https://github.com/VieVibe/Glint/releases/tag/v0.3.4',
      },
      {
        date: '2026-11-24', title: '发布 v0.3.3，加入 Excel 表格预览',
        detail: 'Excel 工作簿可只读查看单元格并切换工作表，样式、图表和嵌入图片可用默认应用查看。预览时直接滚动浏览，按住 Shift 滚动缩放。',
        type: 'milestone', tech: ['WPF', 'Excel'],
        link: 'https://github.com/VieVibe/Glint/releases/tag/v0.3.3',
      },
      {
        date: '2026-11-13', title: '发布 v0.3.2，完善 Markdown 预览',
        detail: 'Markdown 预览支持在排版与源码之间切换。v0.3.2 补充常见 HTML 容器的排版支持；同日项目切换到 MIT 许可证。',
        type: 'milestone', tech: ['WPF', 'Markdown', 'MIT'],
        link: 'https://github.com/VieVibe/Glint/releases/tag/v0.3.2',
      },
      {
        date: '2026-11-05', title: '发布 v0.2.0，加入 Space 文件快速预览',
        detail: '在资源管理器或桌面选中文件后按空格，预览图片、视频、PDF 和文字，或查看 Office 文档的文字内容。',
        type: 'feature', tech: ['WPF', 'Windows'],
        link: 'https://github.com/VieVibe/Glint/releases/tag/v0.2.0',
      },
      {
        date: '2026-11-04', title: '明确源码可用许可与商业使用边界',
        detail: '补充 Glint 源码可用许可证 1.0 与第三方声明，允许商业使用和二次开发，限制原样或换皮收费兜售。',
        type: 'decision', tech: ['源码许可'],
        link: 'https://github.com/VieVibe/Glint/commit/713aeb2',
      },
      {
        date: '2026-11-03', title: '发布 v0.1.1，补齐作者与反馈入口',
        detail: '设置和托盘菜单增加作者 GitHub 与项目反馈入口，提供自带运行时的 Windows x64 ZIP 和 SHA256 校验文件；43 项自动检查及发布包启动检查通过。',
        type: 'milestone', tech: ['WPF', 'GitHub Actions'],
        link: 'https://github.com/VieVibe/Glint/releases/tag/v0.1.1',
      },
      {
        date: '2026-11-03', title: '完成应用启动器原型',
        detail: '实现应用索引、中文与拼音匹配、固定与别名、键盘启动、自动刷新、托盘、便携应用补充和开机启动设置。',
        type: 'feature', tech: ['C#', '.NET 10', 'WPF', 'TinyPinyin'],
        link: 'https://github.com/VieVibe/Glint/commit/f865fb3',
      },
    ],
  },
  {
    name: '阳光明媚',
    slug: 'vie-gallery',
    status: 'validated-iterating',
    description:
      '面向个人和摄影创作者的在线相册。整理原片、选择封面并发布，访客可顺着相册连续浏览、放大作品，也可进入空间漫游。相册可通过链接或二维码海报分享。',
    proposition: '把照片整理成相册，从封面翻到最后一张，也可以走进空间漫游。',
    updatedAt: '2026-11-29',
    image: '/images/projects/generated/gallery-workspace.webp',
    tags: ['Vue 3', 'Three.js', 'GLSL', 'Spring Boot', 'MyBatis-Plus', 'Docker'],
    featured: true,
    cover: { ...galleryWorkspace, caption: '在线相册与空间漫游 · AI 生成示意' },
    coverPhoto: {
      src: '/images/projects/gallery-coast.webp',
      alt: '阳光明媚的示例展览中，海浪拍打草坡下的悬崖',
      caption: '《山海之间》展览 · 海岸来信',
      width: 1280,
      height: 720,
    },
    github: 'https://github.com/VieVibe/vie-gallery',
    demo: 'https://gallery.vie-vibe.cn/app/',
    capabilities: [
      {
        title: '原图保存与作品整理',
        description: '在创作工作区批量上传原图、调整顺序和标题、选择封面。失败的上传可以在任务列表中查看并重试，同一张照片的重试会复用原任务。',
        image: '/images/projects/generated/gallery-workspace.webp',
      },
      {
        title: '16 种照片风格',
        description: '为照片选择胶片、银盐、水纹、丝绸、全息等风格，自由调整效果强度。强度归零即可还原原片，也可减少动态效果，保留静态色彩。',
        image: '/images/projects/generated/gallery-styles.webp',
      },
      {
        title: '连续阅读与空间漫游',
        description: '从封面进入，按作品顺序浏览，点击照片放大并继续翻看。也可进入空间漫游，欣赏创作者选用的潮汐、折廊、照片龙等编排。',
      },
      {
        title: '发布、分享与工作区协作',
        description: '预览草稿后发布，空间配置可从历史版本恢复。分享时可设置访问密码、链接有效期和下载权限，相册所有者也可制作带访问二维码的海报。',
        image: '/images/projects/generated/gallery-workspace.webp',
      },
    ],
    media: [
      galleryWorkspace,
      {
        src: '/images/projects/generated/gallery-styles.webp',
        alt: '四种海岸照片风格的 AI 生成示意图',
        caption: '照片风格 · AI 生成示意',
        width: 1536,
        height: 1024,
      },
    ],
    overview: [
      {
        term: '出发点',
        text: '把一组照片整理成能直接发给别人的相册，用封面和照片顺序讲述主题，也可以布置空间展览。',
      },
      {
        term: '适合谁',
        text: '记录生活的个人用户、整理摄影作品的创作者，以及共同管理相册的协作成员。访客通过分享链接即可进入展览。',
      },
      {
        term: '体验',
        text: '从上传原图、选择封面到预览发布。访客打开链接即可看封面和正文，按分享设置查看或下载作品，也可切换到空间漫游。',
      },
    ],
    flows: [
      {
        title: '创作与发布',
        steps: [
          '选择工作区，上传原图，调整作品顺序、标题与封面',
          '预览相册，需要时展开空间设置，调整照片风格和编排',
          '确认相册内容后发布，设置分享密码、有效期和下载权限',
          '复制相册链接，或制作可扫码访问的 PNG 分享海报',
        ],
      },
      {
        title: '阅读相册',
        steps: [
          '打开分享链接，按相册设置输入访问密码',
          '从封面开始，向下浏览按顺序排布的作品',
          '点击照片放大，用方向键或触屏手势连续翻看',
          '想换一种观看方式时，进入空间漫游',
        ],
      },
    ],
    architecture:
      'Vue 3 + TypeScript 构建工作区与访客相册。访客端分别读取照片和空间配置，默认可先展示封面与照片，进入漫游时才加载 Three.js 场景。GLSL 渲染照片风格，两端共享预设与配置规则。Spring Boot + MyBatis-Plus 负责照片、配置版本、分享访问和工作区权限。',
    validation: [
      '11 月新增浏览器回归，覆盖相册封面与连续浏览、移动端创作工作区，以及空间配置加载缓慢或失败时继续阅读。',
      '2026-09-12：双端达到 V1 Ready，验收通过。',
      '2026-10-16：照片风格与配置更新通过 167 项单元测试、34 项创作者端与 19 项访客端浏览器用例，以及 5 项 Java 配置校验测试；类型检查与双端构建通过。',
      '2026-10-17：170 项单元测试、23 项创作者端与 20 项访客端浏览器用例通过，覆盖多尺寸布局、长标题、移动预览折叠与发布失败恢复。',
      '16 种照片风格使用同一作品进行画面对照与像素差异检查，确认强度归零还原原片；纹理管理、加载重试、低画质回退与减少动态效果均有专项回归。',
    ],
    log: [
      {
        date: '2026-11-29',
        title: '相册先打开，空间漫游按需加载',
        detail: '封面与照片可先于空间配置显示。空间配置加载失败时，相册仍可阅读，访客可以单独重试漫游。',
        type: 'feature',
        tech: ['Vue 3', 'Three.js'],
        link: 'https://github.com/VieVibe/vie-gallery/commit/1530743c135dece0d78aa4c775c1afce89d29621',
      },
      {
        date: '2026-11-26',
        title: '更新相册阅读与创作工作区',
        detail: '访客从封面开始连续阅读，可放大照片并顺序翻看。创作工作区以相册和照片为主，归拢预览、发布与分享入口。',
        type: 'feature',
        tech: ['Vue 3', 'TypeScript'],
        link: 'https://github.com/VieVibe/vie-gallery/commit/d30453dddad97116c55e337554d8da4b952cd3b2',
      },
      {
        date: '2026-11-25',
        title: '扩充空间漫游编排',
        detail: '在潮汐、折廊和空间之外，新增破阵重组、连锁翻面、双扇开合与照片龙，并让折廊可以连续循环观看。',
        type: 'feature',
        tech: ['Three.js', 'TypeScript'],
        link: 'https://github.com/VieVibe/vie-gallery/commit/c010a10b86b722b15b1767a39f1f724c96da70a9',
      },
      {
        date: '2026-11-25',
        title: '上传重试可找回原任务',
        detail: '上传响应丢失或重试时，通过请求标识核对原任务和处理状态，减少重复创建照片。',
        type: 'fix',
        tech: ['Vue 3', 'TypeScript'],
        link: 'https://github.com/VieVibe/vie-gallery/commit/7709ed6b072574aecaa8211b358950eba032327f',
      },
      {
        date: '2026-10-20',
        title: '新增可扫码访问的分享海报',
        detail: '相册所有者可选择版式和尺寸、自定义文案与封面取景，下载带访问二维码的 PNG 海报。扫码沿用相册访问规则。',
        type: 'feature',
        tech: ['Vue 3', 'Spring Boot'],
        link: 'https://github.com/VieVibe/vie-gallery/blob/main/docs/share-poster-studio.md',
      },
      {
        date: '2026-10-17',
        title: '优化观展导航与手机编辑，让作品成为焦点',
        detail: '将作品标题、计数、翻页与风格切换整合到底部导航，修复平板上的控件遮挡。手机编辑支持收起实时预览，相册概览突出封面，作品整理减少重复操作；以文件名命名的公开作品改用作品序号展示。',
        type: 'feature',
        tech: ['Vue 3', 'Three.js'],
        link: 'https://github.com/VieVibe/vie-gallery/commit/997dc18954e2d8497e9010abe5b02aadfbf4c218',
      },
      {
        date: '2026-10-16',
        title: '支持个人与受邀工作区切换',
        detail: '创作者可以查看并切换个人或受邀工作区，在当前标签页保留选择。服务端按成员角色校验每次操作，成员被移除后刷新即可返回默认工作区。',
        type: 'feature',
        tech: ['Vue 3', 'Spring Boot', 'MyBatis-Plus'],
        link: 'https://github.com/VieVibe/vie-gallery/commit/ee74f785d8c2839a15fbb7f7e2e0c25f5a0311f1',
      },
      {
        date: '2026-10-16',
        title: '统一品牌与账户体验',
        detail: '统一“阳光明媚”的名称、图标与页面交互，调整密码长度规则与账户入口，并修复注册时 CSRF Token 过期的问题。',
        type: 'fix',
        tech: ['Vue 3', 'Spring Boot'],
        link: 'https://github.com/VieVibe/vie-gallery/commit/42526ad',
      },
      {
        date: '2026-10-16',
        title: '新增 16 种照片风格与 10 种观看编排',
        detail: '新增丝绸、全息、胶片、水波、银盐与纸张等照片风格，以及翻页画册、空间穿行等观看方式。风格、编排、氛围和版本设置共用配置规则，预设卡展示实际渲染效果，支持强度归零、静态呈色与减少动态效果。',
        type: 'feature',
        tech: ['Three.js', 'GLSL', 'Vue 3', 'TypeScript'],
        link: 'https://github.com/VieVibe/vie-gallery/blob/997dc18954e2d8497e9010abe5b02aadfbf4c218/docs/photo-effects-redesign-2026-10-16.md',
      },
      {
        date: '2026-10-15',
        title: '观展体验重塑：精选画廊空间导航与全流程打磨',
        detail:
          '精选画廊重塑：螺旋/环绕/波浪视图聚焦大图、共享导航与响应式相机取景，保留 reduced-motion 与平面画廊回退，风格选择与发布统一；创建到观展全流程视觉系统统一（登录、创作工作区、配置、发布、访客端），强制发布就绪与访问密码边界；修复空间舞台更新、嵌入动效与自适应纹理质量，120 项单测与多端浏览器验收通过。',
        type: 'feature',
        tech: ['Vue 3', 'Three.js'],
      },
      {
        date: '2026-10-14',
        title: '照片剧场播放器、配置版本管理与预览提速（10.08–10.12）',
        detail:
          'viewer 新增照片剧场：6 种访客布局与 4 种照片构图、差异化转场与 31 秒可控回放，离场恢复原相机与布局；发布配置版本管理全链路落地（原子仓储、版本元数据迁移、历史管理与恢复到草稿，编辑延迟优化）；修复场景背景渐进加载与预览草稿同步，预览冷启动与 admin 加载提速。',
        type: 'feature',
        tech: ['Vue 3', 'Three.js'],
      },
      {
        date: '2026-10-07',
        title: '推荐场景开箱即用与首次发布引导',
        detail:
          '新增推荐场景预设：未配置的画廊由 admin 自动种入、viewer 免服务端配置兜底渲染，开箱即用；发布链路新增草稿/发布状态标识与一键发布，并以就绪横幅引导新用户完成首次发布，氛围选项卡改为场景卡优先、细调收进高级区；8 张场景背景图替换为写实风格素材，修复预览重载与启动状态稳定性。',
        type: 'feature',
        tech: ['Vue 3', 'Three.js'],
      },
      {
        date: '2026-10-06',
        title: '场景背景分层加载、启动提速与投影修复',
        detail:
          'viewer 场景背景支持半分辨率变体与缩略图分层加载，素材带版本参数防旧缓存，舞台画廊与实时预览启动提速；修复全景投影与旋转恢复、旧版背景 schema 兼容、背景请求竞态与纹理释放、admin 配置侧板还原，并补背景旋转 e2e 验收；移除品牌站特性（admin 视图与后端配置一并下线）。',
        type: 'feature',
        tech: ['Three.js', 'Vue 3'],
      },
      {
        date: '2026-10-05',
        title: 'viewer 内置 8 套场景背景，配置面板支持预览选用',
        detail:
          'viewer 预置极简空间、森林之梦、星空夜曲等 8 套全景场景背景图与配套预设，配置栏与 3D 球幕渲染共用；admin 配置中心场景面板支持背景预览与选用，并补充场景面板 e2e 验证。',
        type: 'feature',
        tech: ['Three.js', 'Vue 3'],
      },
      {
        date: '2026-09-30',
        title: '查看器新增照片墙视图，照片标题搜索与筛选安全优化',
        detail:
          'viewer 新增照片墙浏览视图，灯箱弹窗与查看器引擎、布局插件同步重构；admin 图库工作台支持照片标题搜索与状态筛选并做安全优化；两端补充 e2e 验证。',
        type: 'feature',
        tech: ['Vue 3', 'Three.js'],
      },
      {
        date: '2026-09-29',
        title: '品牌站模板体系全链路落地',
        detail:
          '5 套品牌站模板在渲染端、后端与 admin 工作区全链路打通；修复 demo 图片在 /site/ 部署路径下的 404（补齐 base 前缀）与暗房区块标题样式。',
        type: 'feature',
        tech: ['Vue 3', 'Spring Boot'],
      },
      {
        date: '2026-09-27',
        title: 'viewer 氛围渲染升级与 admin 图库工作区增强',
        detail:
          'viewer 新增萤火虫/流星粒子、星迹拖尾与开场电影运镜及光照时段配置，配置中心支持下发相机自转与主题点缀色并实时预览，移除冗余的空间背景主题配置；admin 图库工作台支持拖拽排序、上传进度与原图查看；修复生产形态下预览 iframe 端口丢失导致握手失败。',
        type: 'feature',
        tech: ['Three.js', 'Vue 3'],
      },
      {
        date: '2026-09-24',
        title: '分享支持微信 / QQ 传播',
        detail:
          '分享链接支持微信扫码与 QQ 一键分享，修复微信/QQ 分享卡片与访客端转发引导；清理赛博朋克残留外壳样式与未引用遗留组件；compose 传入本地安全密钥环境变量修复 API 启动。',
        type: 'feature',
        tech: ['Vue 3', 'Docker'],
      },
      {
        date: '2026-09-23',
        title: '短链生成与 token 轮换，部署迁移冲突修复',
        detail:
          '分享链接支持短链生成与历史链接 token 轮换，短链公开路由放行与配置容错；定位并解决 V14/V15 Flyway 迁移冲突，API 健康检查失败可诊断。',
        type: 'fix',
        tech: ['Spring Boot', 'Docker'],
      },
      {
        date: '2026-09-22',
        title: '短链接功能实现与 admin 动效打磨',
        detail:
          'API 实现分享短链接，修复海报预签名 URL 超出 OSS 7 天上限与 CJK 字体缺失；admin 批量卡片倾斜逻辑简化、界面视觉与交互动效增强；部署链路补齐 raw_token 迁移与 API 健康诊断。',
        type: 'feature',
        tech: ['Spring Boot', 'Vue 3', 'Docker'],
      },
      {
        date: '2026-09-21',
        title: '分享海报生成全链路完成（WP-12.1）',
        detail:
          'admin 新增海报生成入口，API 完成海报生成：取真实照片 URL、跨平台字体与详细错误处理；OSS 预签名 URL 设置 Content-Type / Content-Disposition 支持浏览器直览，上传超时放宽至 120s，部署切换 SSL nginx 并消除周期性 502。',
        type: 'feature',
        tech: ['Spring Boot', 'Vue 3', 'Docker'],
      },
      {
        date: '2026-09-20',
        title: '生产存储切换阿里云 OSS 并加密 API 数据',
        detail:
          '生产环境接入阿里云 OSS 对象存储与安全环境变量，API 实现数据加密，预签名 URL 修复双重签名并显式指定 GET；沉淀部署排障指南与一键 502 修复脚本；回退未完成的 URL 存储特性。',
        type: 'feature',
        tech: ['Spring Boot', '阿里云 OSS', 'Docker'],
      },
      {
        date: '2026-09-18',
        title: '生产部署链路落地：Docker 化与 CI/CD',
        detail:
          '新增部署配置、CI/CD workflow 与生产环境模板；修复 Maven 多模块镜像构建、MinIO 镜像源、容器卷路径与 admin/viewer 静态资源代理规则。',
        type: 'feature',
        tech: ['Docker', 'Spring Boot'],
      },
      {
        date: '2026-09-17',
        title: 'Week 1 交付：viewer 渲染增强（WP-10）',
        detail:
          '动态光照、照片过渡动画、粒子性能优化与 Bloom / Fog 艺术调校（WP-10.1~10.4）完成，Week 1 以 demo 模式实测验收收尾；配置面板按反馈重构并加入点击涟漪，修复全屏预览 iframe 未铺满与无效纹理配置。',
        type: 'milestone',
        tech: ['Three.js', 'Vue 3'],
      },
      {
        date: '2026-09-16',
        title: '修复分享链接主机栏与用户菜单点击失效',
        detail: 'viewer 分享链接主机栏与用户菜单恢复可点击。',
        type: 'fix',
        tech: ['Vue 3'],
      },
      {
        date: '2026-09-15',
        title: 'admin 请求超时与创建弹窗交互加固',
        detail: 'gallery-admin 加固请求超时处理与创建弹窗交互。',
        type: 'fix',
        tech: ['Vue 3'],
      },
      {
        date: '2026-09-12',
        title: 'V1 签收：个人相册 V1 Ready 验收通过',
        detail:
          '双端（admin 工作台 / viewer）达到 V1 Ready：原图保存、相册管理、2D/3D 展示、受控链接分享、上传任务中心、配置版本化与资源变体通过真实环境验收；M7.5 综合回归在本机 Docker + 自动化门禁下通过。',
        type: 'milestone',
        tech: ['Vue 3', 'Three.js', 'Spring Boot', 'MyBatis-Plus', 'Docker'],
      },
    ],
  },
  {
    name: 'Erpilot',
    slug: 'erpilot',
    status: 'building',
    description:
      '面向企业业务系统的可插拔 Agent 框架。通过业务模块接入目标系统，由工作台统一处理查询、人工审批和执行恢复。仓库提供 ERP 订单与库存、HTTP 报销和 Roundup 工单示例。',
    proposition:
      '用业务模块接入目标系统，在同一套工作台查询、确认并核对执行结果。',
    updatedAt: '2026-11-16',
    tags: ['Python 3.12', 'FastAPI', 'FastMCP', 'LangGraph', 'SQLite', 'PostgreSQL', 'React'],
    featured: false,
    cover: {
      src: '/images/projects/generated/erpilot-approval.webp',
      alt: 'Erpilot 待审批订单工作台的 AI 生成示意图',
      caption: '可插拔业务 Agent 框架 · AI 生成示意',
      width: 1672,
      height: 941,
    },
    github: 'https://github.com/VieVibe/Erpilot',
    capabilities: [
      {
        title: '可插拔业务模块',
        description: '每个实例启动时选择一个模块。模块定义工具、目标系统接口和结果核对方式；框架校验工具契约与操作者身份，负责会话、人工确认和执行恢复。',
      },
      {
        title: '固定版本的订单审批',
        description:
          '多商品草稿逐版保存，批准绑定指定版本；提交前复核价格与库存，条件变化需重新确认。取消订单和库存调整先展示业务预览。',
      },
      {
        title: '持久化中断与写入对账',
        description:
          'LangGraph interrupt 保存待审批参数，API 用 PostgreSQL checkpoint 恢复；稳定 mutation token 与业务变更同事务记账，结果不明时先查提交事实。',
      },
      {
        title: '政策证据与明确缺口',
        description:
          '订单示例可检索政策，逐问渲染原文和缺口。10 月专项验收中，两种模型均有 11/13 例严格通过，未达到质量门槛。',
      },
      {
        title: '多轮草稿与语义修改预览',
        description:
          '从持久化草稿恢复任务，按版本、行号和 SKU 校验修改。语义预览可先展示创建或修改候选，保存前检查来源和字段范围。',
      },
      {
        title: '只读补货建议',
        description:
          '按销量、库存、采购周期和覆盖天数计算建议，说明零销量、下架与异常数据的限制；不执行采购或库存调整。',
      },
      {
        title: '评测与可复现演示',
        description:
          '报告分别保存调用尝试、执行结果、业务状态与原币种计量；gate 检查质量，strict 检查可比性。无密钥本地演示与真实模型验收分开记录。',
      },
    ],
    overview: [
      {
        term: '问题',
        text: '把自然语言接入业务系统时，需要先校验权限和参数，对写入请求取得人工确认，并在结果不明时核对实际业务记录。',
      },
      {
        term: '对象',
        text: '面向 Agent 应用与 Python 后端开发的项目。仓库有 ERP 订单与库存、连接独立 HTTP 服务的报销示例，以及 Roundup 工单插件与只读工单脚手架。',
      },
      {
        term: '范围',
        text: '无模型密钥的本地演示用脚本模型和临时库跑订单流程。容器演示提供账号登录、会话与审批归属隔离及 PostgreSQL 恢复，覆盖共享业务门店和单 API 进程。',
      },
    ],
    flows: [
      {
        title: '接入业务系统',
        steps: [
          '从只读插件脚手架开始，定义工具参数并绑定目标系统接口',
          '按操作者身份绑定查询权限，为写工具提供审批详情和结果核对能力',
          '检查并安装插件，通过 ERPILOT_MODULE 选择启用的业务模块',
        ],
      },
      {
        title: '草稿到建单',
        steps: [
          '查询商品与报价，保存多商品订单草稿，暂不扣库存',
          '按当前版本和商品行修改，保留旧版快照',
          '提交指定版本，核对客户、金额与库存影响后批准或拒绝',
          '批准后重新校验业务条件，以幂等记录核对建单结果',
        ],
      },
      {
        title: '查政策与看补货',
        steps: [
          '政策检索返回原文、版本、生效信息和引用标识',
          '逐问展示证据或明确缺口，不补写没有依据的政策',
          '补货建议列出统计窗口、采购周期与假设，不触发采购',
        ],
      },
      {
        title: '恢复与复核',
        steps: [
          '历史会话找回持久化任务，多份草稿先澄清目标',
          '页面断连后读取 checkpoint 状态，恢复待审批操作',
          '本地 JSONL 保存过程，评测核对工具、答复与数据库变化',
        ],
      },
    ],
    architecture:
      'FastAPI 通过 SSE 连接 React 工作台，LangGraph 管理工具调用、人工审批和恢复。运行时通过业务模块对接目标系统，订单示例经 FastMCP 使用 SQLite 保存业务数据，正式运行用 PostgreSQL 保存执行状态。业务模块按会话和操作者身份绑定工具和结果核对。',
    validation: [
      '当前离线验收入口覆盖 11 个业务场景，可选浏览器验收和隔离 PostgreSQL 恢复测试；离线演示使用脚本模型。',
      'Roundup 插件附独立验收脚本，覆盖两种账号权限、工单查询与审批、响应丢失后的结果核对和避免重复创建。',
      '2026-10-19：B4 指代最终专项，两模型各 3/3 场景、7/7 轮；B6 补货专项，两模型各 7/7，gate 与 strict 分别通过。固定批次结果不合成为通用成功率。',
      '政策结构化答复专项：GLM 与 DeepSeek 均完整执行 13 例、严格通过 11 例；结束协议和背景条件拆分仍有失败，可比性通过不等于质量门槛通过。',
      '冻结检索集 36 问，dev 12 / test 24；当前向量策略 test Recall@3 为 96.9%，语料外空返回 87.5%。RRF 未全面超过现有策略，未替换默认检索。该结果不代表模型回答成功率。',
      '连续任务候选：DeepSeek 3/3 场景、17/17 轮通过；GLM 1/3 场景，执行 7/17 轮、其中 5 轮通过，客户全称缩写失败保留。未执行轮不计通过，候选保持可选。',
      '2026-10-19 工程记录：后端离线 1062 passed / 21 skipped / 47 deselected，其后交付包两项测试另行通过；前端 84 项、TypeScript / Vite 构建与三项浏览器离线断言通过。离线演示不计作真实模型成绩。',
      '历史恢复证据：2026-10-08 硬退出进程测试 19 项通过；R01–R06 为进程测试，R07–R10 为当时组件覆盖，未扩写成后续全部业务路径已重验。ADR-0010 仍待评审。',
    ],
    log: [
      {
        date: '2026-11-16',
        title: '接入 Roundup 工单，验证外部系统的审批与恢复',
        detail: '用独立运行的 Roundup 验证按操作者身份查询与创建工单，覆盖人工审批、上游权限拒绝和提交响应丢失后的结果核对。同日完善只读工单插件脚手架与契约检查。',
        type: 'feature',
        tech: ['Python', 'Roundup', 'HTTP'],
        link: 'https://github.com/VieVibe/Erpilot/tree/main/examples/roundup-plugin',
      },
      {
        date: '2026-11-15',
        title: '将 Erpilot 扩展为可插拔的业务 Agent 框架',
        detail: '将会话、工具调用、审批和恢复从 ERP 示例中抽离。每个实例可选择一个业务模块，订单和 HTTP 报销作为接入示例。',
        type: 'milestone',
        tech: ['Python', 'FastAPI', 'LangGraph'],
        link: 'https://github.com/VieVibe/Erpilot/commit/0aff1be8023311667f73e383f8cc13d71ae13560',
      },
      {
        date: '2026-11-05',
        title: '补齐一键演示与可复现验收',
        detail: '提供无需模型密钥的本地订单演示、离线验证入口，以及带账号和持久恢复的容器演示。',
        type: 'milestone',
        tech: ['Python', 'Docker', 'PostgreSQL'],
        link: 'https://github.com/VieVibe/Erpilot/commit/aee1b35575b956c705624c745224cc1aff200946',
      },
      {
        date: '2026-10-20',
        title: '开发实录第 7 篇：多轮状态与上下文实验',
        detail: '发布固定历史快照与真实连续任务对照，区分字段保留、模型用对信息与业务保护参数；保留两模型未共同通过的结果，候选策略不切默认。',
        type: 'milestone',
        tech: ['Python', 'LangGraph', '上下文工程'],
        article: '/articles/ai/context-and-multi-turn-state',
      },
      {
        date: '2026-10-20',
        title: '开发实录第 6 篇：政策 RAG 的检索与回答',
        detail: '分别说明 36 问冻结检索对照与 13 例结构化答复，介绍本轮引用绑定、程序原文渲染和安全降级；两模型 11/13 的严格失败如实保留。',
        type: 'milestone',
        tech: ['Python', 'RAG', '评测'],
        article: '/articles/ai/rag-evidence-and-answers',
      },
      {
        date: '2026-10-20',
        title: '开发实录第 5 篇：从工具名到业务状态的评测',
        detail: '发布工具执行证据、禁止调用、数据库状态、评分器修正、质量门槛与原币种计量的复盘，不把定点重跑拼成一次全量成功率。',
        type: 'milestone',
        tech: ['Python', '评测'],
        article: '/articles/ai/agent-evaluation',
      },
      {
        date: '2026-10-20',
        title: '开发实录第 4 篇：幂等与崩溃对账',
        detail: '说明稳定 token、业务变更与结果同事务记账、SQLite 写锁及原 token 对账；附临时库复现脚本，并明确历史硬退出矩阵的验证范围。',
        type: 'milestone',
        tech: ['Python', 'SQLite', 'LangGraph'],
        article: '/articles/ai/idempotency-and-recovery',
      },
      {
        date: '2026-10-20',
        title: '开发实录第 3 篇：LangGraph 中断与固定版本审批',
        detail: '从进程内审批门讲到持久化 interrupt，核对 pending、规范化参数、期限与草稿版本，说明 PostgreSQL checkpoint 和业务 SQLite 的分工。',
        type: 'milestone',
        tech: ['LangGraph', 'PostgreSQL', 'HITL'],
        article: '/articles/ai/langgraph-approval',
      },
      {
        date: '2026-10-20',
        title: '开发实录第 2 篇：MCP 工具契约与错误恢复',
        detail: '承接首篇预告，发布 ERP 查询接入、工具描述、错误 hint、摘要与聚合返回及桥接限制；六篇新文均附可校验的随文源码与报告快照。',
        type: 'milestone',
        tech: ['Python', 'FastMCP'],
        article: '/articles/ai/mcp-server-tool-contracts',
      },
      {
        date: '2026-10-19',
        title: '连续业务上下文验证与作品交付',
        detail: '三场景共计划 17 轮，真实模型经 LangGraph → MCP → 临时 SQLite 连续执行。候选 DeepSeek 全部通过，GLM 客户全称缩写等失败保留；110 请求均有 usage，两个币种独立审计。完成统一投递材料与可校验源码、字幕录屏交付，本阶段仍未部署。',
        type: 'milestone',
        tech: ['LangGraph', 'FastMCP', 'SQLite', '评测'],
        article: '/articles/ai/context-and-multi-turn-state',
      },
      {
        date: '2026-10-19',
        title: '政策检索对照与结构化回答验收',
        detail: '36 问冻结检索集完成向量、BM25、RRF 对照，保留现有向量默认值；compose_policy_answer 绑定本轮原文、版本与哈希，程序渲染回答。两模型完整十三例均为严格 11/13，质量 gate 未通过，结束协议与条件拆分继续待办。',
        type: 'feature',
        tech: ['Python', 'RAG', '评测'],
        article: '/articles/ai/rag-evidence-and-answers',
      },
      {
        date: '2026-10-19',
        title: 'B4 指代与 B6 补货完成最终专项验收',
        detail: 'B4 最终指代专项两模型各 3/3 场景、7/7 轮，B6 最终补货专项两模型各 7/7，均通过质量门槛和同源码可比性检查；旧失败、未知 usage 与冻结预算独立保留。',
        type: 'milestone',
        tech: ['Python', 'FastMCP', '评测'],
      },
      {
        date: '2026-10-17',
        title: '只读补货与无密钥演示落地，强化草稿指代',
        detail: '补货工具按销量、库存、采购周期与覆盖天数给出建议，不执行采购或调库存；加入临时库、脚本模型的十个本地演示场景和浏览器入口。草稿修改强化版本、行号与 expected_sku 校验，评测补充危险工具请求和逐轮业务状态。',
        type: 'feature',
        tech: ['Python', 'FastMCP', 'React', '评测'],
      },
      {
        date: '2026-10-15',
        title: 'M4 写审批链与崩溃恢复收口，政策 RAG 接入并通过真实验收',
        detail:
          '汇总 2026-10-05～10-09 批次（44 项提交、29 项实质）：M4 写操作+HITL 落地挂起式审批事件协议与三端审批交互，LangGraph HITL 完成 PostgreSQL 持久化，凭 mutation token 对账与 durable cursor 重放补齐崩溃恢复，恢复矩阵 R01–R06 在隔离库全通过；新增 packages/rag 政策检索引擎并经 search_policy 只读工具接入 loop，政策检索通过真实链路验收，多供应商 provider 配置（zhipu/deepseek/qwen）同步落地；评测体系扩至 35 条固定基线（scorer v2.4、注入对抗用例、版本化趋势与报告完整性修复），离线单测峰值 152 项全绿。',
        type: 'milestone',
        tech: ['Python', 'LangGraph', 'PostgreSQL', 'FastMCP', 'React'],
      },
      {
        date: '2026-09-30',
        title: 'M1 收口：本地 trace + 三条入口 + 首篇文章发布',
        detail:
          'trace 六类记录逐行落盘（run_start / step_start / step_end / tool_call / run_end / run_error），异常留痕后原样抛出；typer + rich CLI 支持 chat 与 replay；FastAPI SSE 链路与 React 流式页（fetch + ReadableStream 手解 SSE）打通，前后端协议镜像同步；ADR-0002 手写 loop 优先、ADR-0003 本地 JSONL trace 先行。测试增至 44 项。首篇系列文章《手写 Agent Loop》在 Vie 发布，并沉淀撰写规则：禁虚构经历与数据、客观口吻、代码片段与仓库逐行 diff。',
        type: 'milestone',
        tech: ['Python', 'FastAPI', 'React'],
        article: '/articles/ai/handwritten-agent-loop',
      },
      {
        date: '2026-09-29',
        title: 'M1 第 3 周：并行工具调用 + 错误回填策略 v1 + 上下文压缩',
        detail:
          '同一轮多个 tool_calls 用 asyncio.as_completed 并发执行（完成序转发、调用序回填）；工具报错回填为结构化 JSON，瞬态错误按重试策略自动重试、确定性错误立即回填让模型改道；上下文压缩 v1：超长截断 + 整轮丢弃，裁剪边界不落在工具交换中间。3 步真实链路验收通过，第 2 轮模型自发并行调用两工具（≈¥0.0003）。',
        type: 'feature',
        tech: ['Python', 'asyncio'],
      },
      {
        date: '2026-09-29',
        title: 'M1 第 2 周：工具调用循环 + 防护 + 结构化输出',
        detail:
          'Tool 协议：Pydantic 参数模型自动生成 OpenAI tools schema（递归剥 title）；AgentLoop 主循环：schema 注入 → 解析 tool_calls → 校验 → 执行 → 回填 → 再生成；max_steps 防死循环 + 单工具超时；结构化输出走提示词注入 schema + Pydantic 强校验。单工具任务 2 步真实链路验收通过。',
        type: 'feature',
        tech: ['Python', 'Pydantic'],
      },
      {
        date: '2026-09-29',
        title: 'M1 第 1 周：LLM client 流式 + usage / 成本计量',
        detail:
          'AsyncOpenAI 流式补全，事件模型保证恰好以一个终止事件结束；GLM-5.3 Flash 价目表成本估算；传输层 mock（httpx2.MockTransport）11 项单测不烧真实 token。',
        type: 'feature',
        tech: ['Python', 'OpenAI SDK'],
      },
      {
        date: '2026-09-29',
        title: '项目启动：uv workspace 脚手架与选型定案',
        detail:
          '四包骨架（agent_core / mcp_erp / erp_store / evals）+ CI 就绪；ADR-0001 定技术栈：Python 3.12 + FastAPI + FastMCP + PostgreSQL + LiteLLM（GLM-5.3 Flash）+ React，对齐行业真实 agent 栈。',
        type: 'milestone',
        tech: ['uv', 'FastAPI', 'PostgreSQL'],
      },
    ],
  },
]
