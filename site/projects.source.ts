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
  logIntro: string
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
    status: 'live',
    description:
      '在 Windows 上按 Alt+Space，输入 wx 就能找到微信。在桌面或资源管理器选中文件，按空格预览图片、PDF、Markdown 或 Excel 工作表。',
    proposition: '用拼音找应用，按空格看文件。',
    logIntro: '轻启从一个拼音启动器开始。加入文件预览后，开发重点也从搜索排序扩展到文件解码、窗口关闭和连续预览时的资源占用。',
    updatedAt: '2026-12-14',
    tags: ['C#', '.NET 10', 'WPF', 'TinyPinyin', 'Windows'],
    featured: false,
    cover: {
      src: '/images/projects/glint-mint.png',
      alt: '轻启 Glint 薄荷色应用图标',
      caption: 'Windows x64 启动器与文件预览 · v0.3.4',
      width: 512,
      height: 512,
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
        date: '2026-12-14',
        title: 'v0.3.4 给搜索和预览窗口加上液态玻璃',
        detail: '两个窗口共用透明度和磨砂强度设置。用方向键切换应用时，顶部按钮会跟着更新，按回车或点按钮就能启动当前应用。唤出和收起窗口也有了过渡动效。',
        type: 'milestone', tech: ['WPF', 'Windows'],
        link: 'https://github.com/VieVibe/Glint/releases/tag/v0.3.4',
      },
      {
        date: '2026-11-24',
        title: 'v0.3.3 按空格查看 Excel 工作表',
        detail: '预览里可以切换工作表、只读查看单元格。要看图表、样式或嵌入图片，按回车用默认应用打开。滚轮和 Excel 检查通过，但连续预览 100 次后的句柄增长仍超过测试阈值，旧版也能复现。',
        type: 'milestone', tech: ['WPF', 'Excel'],
        link: 'https://github.com/VieVibe/Glint/releases/tag/v0.3.3',
      },
      {
        date: '2026-11-13',
        title: 'v0.3.2 修复 README 中直接露出的 HTML 标签',
        detail: '排版视图能识别居中容器、换行和分隔线，隐藏 HTML 注释和脚本。切换到源码视图仍能查看原文。项目同日改用 MIT 许可证。',
        type: 'fix', tech: ['WPF', 'Markdown', 'MIT'],
        link: 'https://github.com/VieVibe/Glint/releases/tag/v0.3.2',
      },
      {
        date: '2026-11-05',
        title: 'v0.2.0 在资源管理器里按空格预览文件',
        detail: '选中文件后按空格查看图片、视频、PDF 或文档文字，再按一次关闭。在地址栏输入或重命名文件时，空格仍用来打字。文件读取和解码移到后台，预览窗口可继续响应。',
        type: 'feature', tech: ['WPF', 'Windows'],
        link: 'https://github.com/VieVibe/Glint/releases/tag/v0.2.0',
      },
      {
        date: '2026-11-04',
        title: '记录初版源码许可的分发限制',
        detail: '当时的源码可用许可证 1.0 允许商业使用和二次开发，限制直接转售或只换外观后收费分发。11 月 13 日项目已改用 MIT，这条记录仅说明当时的约定。',
        type: 'decision', tech: ['源码许可'],
        link: 'https://github.com/VieVibe/Glint/commit/713aeb2',
      },
      {
        date: '2026-11-03',
        title: 'v0.1.1 发布便携包和校验文件',
        detail: 'Windows x64 压缩包自带运行时，发布页同时提供 SHA-256 校验文件。该版通过 43 项自动检查和启动检查，用户也能从设置或托盘直接提交反馈。',
        type: 'milestone', tech: ['WPF', 'GitHub Actions'],
        link: 'https://github.com/VieVibe/Glint/releases/tag/v0.1.1',
      },
      {
        date: '2026-11-03',
        title: '首版启动器支持拼音和自定义别名',
        detail: '从开始菜单和 Windows 应用列表建立索引，输入中文、全拼或首字母即可查找。搜不到的便携应用可以手动添加，常用应用可以固定或另起别名。',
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
      '为一组照片选封面、排顺序，发布成在线相册。访客能逐张翻看，也能进入三维空间。分享时可设置密码、有效期和下载权限。',
    proposition: '选好封面和顺序，把一组照片分享给朋友。',
    logIntro: '阳光明媚最初围绕三维展览设计。后来把选片、编排和分享放回工作区的主要位置，让访客先看到照片，再自行决定是否进入影像世界。',
    updatedAt: '2026-12-15',
    image: '/images/projects/generated/gallery-workspace.webp',
    tags: ['Vue 3', 'Three.js', 'GLSL', 'Spring Boot', 'MyBatis-Plus', 'Docker'],
    featured: true,
    cover: { ...galleryWorkspace, caption: '在线相册与影像世界 · AI 生成示意' },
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
        description: '批量上传原图后按画幅筛选，选中多张照片同步放大对比，再决定用哪张做封面。失败的上传可以在任务列表中查看并重试，同一张照片的重试会复用原任务。',
        image: '/images/projects/generated/gallery-workspace.webp',
      },
      {
        title: '16 种照片风格',
        description: '为照片选择胶片、银盐、水纹、丝绸、全息等风格，自由调整效果强度。强度归零即可还原原片，也可减少动态效果，保留静态色彩。',
        image: '/images/projects/generated/gallery-styles.webp',
      },
      {
        title: '画册、缩略图和影像世界',
        description: '从封面进入，按作品顺序浏览，点击照片放大并继续翻看。也可进入影像世界，在环幕中翻看照片或切换章节。',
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
      '12 月新增选片对比、焦点恢复和环幕切换的浏览器用例。11 月的浏览器回归覆盖相册封面与连续浏览、移动端创作工作区，以及空间配置加载缓慢或失败时继续阅读。',
      '2026-09-12：双端达到 V1 Ready，验收通过。',
      '2026-10-16：照片风格与配置更新通过 167 项单元测试、34 项创作者端与 19 项访客端浏览器用例，以及 5 项 Java 配置校验测试；类型检查与双端构建通过。',
      '2026-10-17：170 项单元测试、23 项创作者端与 20 项访客端浏览器用例通过，覆盖多尺寸布局、长标题、移动预览折叠与发布失败恢复。',
      '16 种照片风格使用同一作品进行画面对照与像素差异检查，确认强度归零还原原片；纹理管理、加载重试、低画质回退与减少动态效果均有专项回归。',
    ],
    log: [
      {
        date: '2026-12-15',
        title: '并排对比照片，选好封面再发布',
        detail: '工作区可以按画幅筛选照片，按住 Shift 连选后同步放大，逐张检查同一处细节。选定封面后，访客可在画册和缩略图之间切换，也可以从上次看到的照片继续。',
        type: 'feature',
        tech: ['Vue 3', 'TypeScript'],
        link: 'https://github.com/VieVibe/vie-gallery/commit/5f73185',
      },
      {
        date: '2026-12-15',
        title: '从影像世界切到环幕看图，保留当前作品',
        detail: '想仔细看一张照片时，可以切到环幕，左右拖动切换作品。回到相册或切换影像世界时仍定位在同一张照片。减少动态效果时也能直接选择章节。',
        type: 'feature',
        tech: ['Three.js', 'Vue 3'],
        link: 'https://github.com/VieVibe/vie-gallery/commit/5f73185',
      },
      {
        date: '2026-12-09',
        title: '手机上滚到相册深处也能查看上传进度',
        detail: '照片较多时，上传任务入口容易被挤出屏幕。现在排队中的任务会保留进度入口，创作者能直接查看详情，再回到相册操作区。',
        type: 'fix',
        tech: ['Vue 3', '移动端'],
        link: 'https://github.com/VieVibe/vie-gallery/commit/b02c0d4',
      },
      {
        date: '2026-12-07',
        title: '三个影像世界各有六个章节',
        detail: '“记忆生命体”“穿过这一刻”和“照片交响”都用相册里的照片演绎六个章节。加载下一页失败时，“穿过这一刻”会保留当前照片，重试成功后再继续。',
        type: 'feature',
        tech: ['Three.js', 'TypeScript'],
        link: 'https://github.com/VieVibe/vie-gallery/commit/bb5ae05',
      },
      {
        date: '2026-11-29',
        title: '先显示相册，按需加载空间漫游',
        detail: '过去打开相册还要等空间配置。现在封面和照片可以先显示，配置加载失败也能继续看图。想进入漫游时，只需单独重试这一项。',
        type: 'feature',
        tech: ['Vue 3', 'Three.js'],
        link: 'https://github.com/VieVibe/vie-gallery/commit/1530743c135dece0d78aa4c775c1afce89d29621',
      },
      {
        date: '2026-11-26',
        title: '把访客的阅读顺序交给创作者',
        detail: '访客从封面开始，顺着作者排好的顺序往下看，放大后也能接着翻。工作区把照片整理放在前面，预览、发布和分享集中在同一处。',
        type: 'feature',
        tech: ['Vue 3', 'TypeScript'],
        link: 'https://github.com/VieVibe/vie-gallery/commit/d30453dddad97116c55e337554d8da4b952cd3b2',
      },
      {
        date: '2026-11-25',
        title: '空间漫游新增四种照片编排',
        detail: '新增破阵重组、连锁翻面、双扇开合和照片龙。原有的折廊支持循环播放，走到末尾后可以继续观看。',
        type: 'feature',
        tech: ['Three.js', 'TypeScript'],
        link: 'https://github.com/VieVibe/vie-gallery/commit/c010a10b86b722b15b1767a39f1f724c96da70a9',
      },
      {
        date: '2026-11-25',
        title: '上传响应丢失后，先查原任务',
        detail: '服务器可能已经收到照片，浏览器却没有拿到响应。重试时用原请求标识查找任务和处理状态，减少同一张照片被重复创建的情况。',
        type: 'fix',
        tech: ['Vue 3', 'TypeScript'],
        link: 'https://github.com/VieVibe/vie-gallery/commit/7709ed6b072574aecaa8211b358950eba032327f',
      },
      {
        date: '2026-10-20',
        title: '把相册链接做成可打印的二维码海报',
        detail: '相册所有者可以选择版式、尺寸和封面裁切范围，改好文字后下载 PNG。二维码指向原分享入口，扫码访问仍要遵守相册的密码和有效期设置。',
        type: 'feature',
        tech: ['Vue 3', 'Spring Boot'],
        link: 'https://github.com/VieVibe/vie-gallery/blob/main/docs/share-poster-studio.md',
      },
      {
        date: '2026-10-17',
        title: '解决平板翻页控件遮挡照片的问题',
        detail: '把标题、作品序号、翻页和风格切换移到底部导航。手机上整理照片时可以收起实时预览。公开作品如果仍用文件名作标题，访客看到的是作品序号。',
        type: 'fix',
        tech: ['Vue 3', 'Three.js'],
        link: 'https://github.com/VieVibe/vie-gallery/commit/997dc18954e2d8497e9010abe5b02aadfbf4c218',
      },
      {
        date: '2026-10-16',
        title: '区分个人相册和受邀工作区',
        detail: '每个浏览器标签页保留自己的工作区选择，便于分别管理个人相册和受邀相册。服务端按成员角色检查操作权限，成员被移除后可刷新回到默认工作区。',
        type: 'feature',
        tech: ['Vue 3', 'Spring Boot', 'MyBatis-Plus'],
        link: 'https://github.com/VieVibe/vie-gallery/commit/ee74f785d8c2839a15fbb7f7e2e0c25f5a0311f1',
      },
      {
        date: '2026-10-16',
        title: '修复注册时请求令牌过期的问题',
        detail: '修复注册流程中 CSRF 令牌过期引起的提交失败，调整密码长度提示和账户入口。创作端与访客端统一使用“阳光明媚”的名称和图标。',
        type: 'fix',
        tech: ['Vue 3', 'Spring Boot'],
        link: 'https://github.com/VieVibe/vie-gallery/commit/42526ad',
      },
      {
        date: '2026-10-16',
        title: '照片风格和观看编排可以分别选择',
        detail: '加入 16 种照片风格和 10 种观看编排。创作者可以保留翻页顺序，只把胶片色调换成银盐黑白。风格强度降到零时还原原片，也可只保留静态色彩。',
        type: 'feature',
        tech: ['Three.js', 'GLSL', 'Vue 3', 'TypeScript'],
        link: 'https://github.com/VieVibe/vie-gallery/blob/997dc18954e2d8497e9010abe5b02aadfbf4c218/docs/photo-effects-redesign-2026-10-16.md',
      },
      {
        date: '2026-10-15',
        title: '三种空间布局共用一套翻页导航',
        detail: '螺旋、环绕和波浪视图都围绕当前大图取景，切换布局后沿用同一套导航。访客可减少动态效果或退回平面画廊。这一轮通过 120 项单元测试及多端浏览器验收。',
        link: 'https://github.com/VieVibe/vie-gallery/commit/e3e2fd4',
        type: 'feature',
        tech: ['Vue 3', 'Three.js'],
      },
      {
        date: '2026-10-14',
        title: '退出照片剧场后回到原来的视角',
        detail: '10 月 8 日至 12 日的改动加入了 31 秒的可控回放，退出时恢复原相机和布局。同期增加配置版本管理，可把历史版本恢复到草稿，预览后再决定是否发布。',
        link: 'https://github.com/VieVibe/vie-gallery/commit/bfc908c',
        type: 'feature',
        tech: ['Vue 3', 'Three.js'],
      },
      {
        date: '2026-10-07',
        title: '第一次发布前，先给相册一套可用场景',
        detail: '新相册还没有空间配置时，创作端先生成推荐草稿，访客端也有默认场景。页面标明草稿和已发布状态，并提示首次发布还缺哪些步骤。',
        link: 'https://github.com/VieVibe/vie-gallery/commit/f924286',
        type: 'feature',
        tech: ['Vue 3', 'Three.js'],
      },
      {
        date: '2026-10-06',
        title: '全景背景先加载缩略图，再换高清素材',
        detail: '背景增加缩略图和半分辨率版本，素材地址带版本号。切换场景时处理旧请求晚到和纹理释放，修复全景旋转角度无法恢复的问题。同日移除品牌站模板功能。',
        link: 'https://github.com/VieVibe/vie-gallery/commit/53640fb',
        type: 'feature',
        tech: ['Three.js', 'Vue 3'],
      },
      {
        date: '2026-10-05',
        title: '在配置面板预览八套全景背景',
        detail: '创作者可以先比较极简空间、森林之梦、星空夜曲等背景。面板和访客端的三维球幕共用同一组预设，选中后即可预览场景。',
        link: 'https://github.com/VieVibe/vie-gallery/commit/4985c74',
        type: 'feature',
        tech: ['Three.js', 'Vue 3'],
      },
      {
        date: '2026-09-30',
        title: '照片墙支持浏览，工作区支持按标题找图',
        detail: '访客从照片墙选中一张作品后，可以放大查看。创作者在图库按标题和处理状态筛选照片，两端都补充了浏览器测试。',
        link: 'https://github.com/VieVibe/vie-gallery/commit/724f230',
        type: 'feature',
        tech: ['Vue 3', 'Three.js'],
      },
      {
        date: '2026-09-29',
        title: '试做五套品牌站模板，后续已移除',
        detail: '当时把模板配置接入工作区、后端和展示页，并补上部署路径前缀，修复示例图在子目录下无法加载的问题。这项功能于 10 月 6 日移除，保留此记录便于追溯。',
        link: 'https://github.com/VieVibe/vie-gallery/commit/0780586',
        type: 'feature',
        tech: ['Vue 3', 'Spring Boot'],
      },
      {
        date: '2026-09-27',
        title: '工作区支持拖动排序和查看上传进度',
        detail: '创作者可以拖动照片调整顺序，查看原图和上传进度。访客端加入光照时段与粒子效果。另修复了生产环境中预览地址丢失端口、内嵌页面无法连接的问题。',
        link: 'https://github.com/VieVibe/vie-gallery/commit/59c1829',
        type: 'feature',
        tech: ['Three.js', 'Vue 3'],
      },
      {
        date: '2026-09-24',
        title: '通过微信扫码或 QQ 分享相册',
        detail: '分享窗口增加微信扫码和 QQ 分享入口，调整转发卡片与访客提示。短链失效时直接返回对应错误，避免被误报为需要登录。',
        link: 'https://github.com/VieVibe/vie-gallery/commit/34307e8',
        type: 'feature',
        tech: ['Vue 3', 'Docker'],
      },
      {
        date: '2026-09-23',
        title: '修复短链迁移冲突，支持更换访问令牌',
        detail: '补齐公开短链的访问路由，已有分享链接也能更换访问令牌。部署时发现 V14 和 V15 两次数据库迁移冲突，修复后增加了 API 启动失败的诊断信息。',
        link: 'https://github.com/VieVibe/vie-gallery/commit/43dfd51',
        type: 'fix',
        tech: ['Spring Boot', 'Docker'],
      },
      {
        date: '2026-09-22',
        title: '修复海报链接过期设置和中文缺字',
        detail: '海报图片的预签名链接有效期超过了存储服务允许的 7 天上限。调整签名期限并补齐中文字体，解决图片无法读取和海报文字显示不全的问题。',
        link: 'https://github.com/VieVibe/vie-gallery/commit/8d6db3f',
        type: 'fix',
        tech: ['Spring Boot', 'Vue 3', 'Docker'],
      },
      {
        date: '2026-09-21',
        title: '用相册里的真实照片生成分享海报',
        detail: '工作区增加海报入口，后端从对象存储读取照片并排版。为图片响应补上内容类型和展示方式，让浏览器能直接预览生成结果。',
        link: 'https://github.com/VieVibe/vie-gallery/commit/ebe6479',
        type: 'feature',
        tech: ['Spring Boot', 'Vue 3', 'Docker'],
      },
      {
        date: '2026-09-20',
        title: '生产照片迁入阿里云 OSS',
        detail: '将生产图片存储接到 OSS。排查图片无法读取的问题时，修复了地址重复签名，并明确按 GET 请求生成访问链接。',
        link: 'https://github.com/VieVibe/vie-gallery/commit/c6921a2',
        type: 'feature',
        tech: ['Spring Boot', '阿里云 OSS', 'Docker'],
      },
      {
        date: '2026-09-18',
        title: '用 Docker 和 CI/CD 部署相册两端',
        detail: '把构建与发布步骤写进工作流，修正 Maven 多模块镜像构建、容器挂载路径和静态资源代理规则。创作端与访客端分别从对应目录提供文件。',
        link: 'https://github.com/VieVibe/vie-gallery/commit/85c01bd',
        type: 'feature',
        tech: ['Docker', 'Spring Boot'],
      },
      {
        date: '2026-09-17',
        title: '照片切换时同步改变光照和雾效',
        detail: '加入动态光照和照片转场，调整粒子渲染、泛光和雾效。修复全屏预览时画布没有铺满内嵌窗口的问题，这一轮使用演示模式验收。',
        link: 'https://github.com/VieVibe/vie-gallery/commit/9466b03',
        type: 'milestone',
        tech: ['Three.js', 'Vue 3'],
      },
      {
        date: '2026-09-16',
        title: '修复本地分享地址和无法点击的账户菜单',
        detail: '开发环境生成的链接原先指向生产域名，现改用本地地址。概览和成员页的正文还会盖住下拉菜单，调整导航层级后可正常点击退出。',
        link: 'https://github.com/VieVibe/vie-gallery/commit/7e01ba6',
        type: 'fix',
        tech: ['Vue 3'],
      },
      {
        date: '2026-09-15',
        title: '给写请求设定超时，修复新建弹窗重开',
        detail: '写请求等待超过 15 秒会中止并提示。修复关闭动画期间遮罩拦截点击的问题，补充了按 Esc 关闭、焦点返回、重新打开和创建后跳转的测试。',
        link: 'https://github.com/VieVibe/vie-gallery/commit/dba2ba6',
        type: 'fix',
        tech: ['Vue 3'],
      },
      {
        date: '2026-09-12',
        title: '个人相册 V1 通过双端验收',
        detail: '从上传原图、管理相册到分享给访客，工作区和查看器完成真实环境验收。覆盖平面与三维展示、上传任务、配置版本和不同尺寸的图片资源，综合回归在本机 Docker 环境通过。',
        link: 'https://github.com/VieVibe/vie-gallery/commit/3d37868',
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
      '把订单、报销或工单系统接入 Agent。模型提出操作，人核对后再提交。如果请求超时，框架通过业务模块查询原请求的结果，避免重复写入。',
    proposition: '让 Agent 准备操作，由人确认，再向业务系统核对结果。',
    logIntro: 'Erpilot 从订单查询起步，逐步加入人工审批、写入对账和多轮评测。接入报销与工单系统后，业务模块负责解释各自的权限和提交结果。',
    updatedAt: '2026-12-10',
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
          '按操作者身份绑定查询权限，为写工具声明目标系统标识，提供审批详情和结果核对能力',
          '安装插件后检查入口、工具契约和依赖，通过 ERPILOT_MODULE 选择业务模块',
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
          'API 默认记录运行元数据，离线验收使用完整记录核对工具、答复与数据库变化',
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
        date: '2026-12-10',
        title: '更换业务系统后，旧审批不能继续执行',
        detail: '写入插件要声明目标系统或组织的稳定标识。会话和检查点保存该标识的摘要，恢复时如果目标已变，程序会拒绝执行旧审批。升级插件前要在原部署处理这些待办。',
        type: 'decision',
        tech: ['Python', 'LangGraph'],
        link: 'https://github.com/VieVibe/Erpilot/commit/43aac9c',
      },
      {
        date: '2026-12-10',
        title: '运行日志默认只保留排查所需的元数据',
        detail: 'API 默认记录事件、耗时、用量、结果状态和错误类型。需要查看消息和工具参数时再启用完整模式。新生成的 API 本地记录默认保留 30 天，离线验收仍保存完整回放。',
        type: 'decision',
        tech: ['FastAPI', 'JSONL'],
        link: 'https://github.com/VieVibe/Erpilot/commit/43aac9c',
      },
      {
        date: '2026-12-10',
        title: '启动模型前先检查插件和依赖',
        detail: '用 erpilot plugin list 查看已安装的入口和重名情况，再用 plugin check 检查工具契约。加上 --health 可以探测插件声明的依赖，没有配置探测时会单独标明。',
        type: 'feature',
        tech: ['Python', 'CLI'],
        link: 'https://github.com/VieVibe/Erpilot/commit/d99e214',
      },
      {
        date: '2026-11-16',
        title: '用 Roundup 验证工单只创建一次',
        detail: '在独立运行的工单系统里分别测试两种账号权限。创建工单需要人工确认，遇到上游拒绝就停止。提交响应丢失时先查原请求的结果，避免再开一张相同工单。',
        type: 'feature',
        tech: ['Python', 'Roundup', 'HTTP'],
        link: 'https://github.com/VieVibe/Erpilot/tree/main/examples/roundup-plugin',
      },
      {
        date: '2026-11-15',
        title: '把订单流程拆成可安装的业务模块',
        detail: '框架负责会话、工具调度、审批和恢复，模块负责目标系统接口、权限和结果核对。一个实例启动时选择一个模块，仓库提供 ERP 订单和 HTTP 报销两种接入示例。',
        type: 'milestone',
        tech: ['Python', 'FastAPI', 'LangGraph'],
        link: 'https://github.com/VieVibe/Erpilot/commit/0aff1be8023311667f73e383f8cc13d71ae13560',
      },
      {
        date: '2026-11-05',
        title: '本地演示可以离线跑完一笔订单',
        detail: '没有模型密钥时，可用脚本模型和临时数据库体验下单。要检查账号隔离与重启后的审批恢复，可切换到带 PostgreSQL 的容器演示。两种演示都不计入真实模型成绩。',
        type: 'milestone',
        tech: ['Python', 'Docker', 'PostgreSQL'],
        link: 'https://github.com/VieVibe/Erpilot/commit/aee1b35575b956c705624c745224cc1aff200946',
      },
      {
        date: '2026-10-20',
        title: '多轮实验复盘，模型看到了哪一行',
        detail: '把固定历史答题与连续改单分开看。第 31 行可能在压缩时被裁掉，也可能完整保留下来却被模型选错。两类失败分别需要检查输入和工具参数。',
        type: 'decision',
        tech: ['Python', 'LangGraph', '上下文工程'],
        article: '/articles/ai/context-and-multi-turn-state',
      },
      {
        date: '2026-10-20',
        title: '政策问答复盘，一条引用能回答几个问题',
        detail: '用退货地址和联系电话拆解逐问核对。模型只能选择本次检索得到的引用，程序负责展示原文。没有依据的问题单独指出缺口。',
        type: 'decision',
        tech: ['Python', 'RAG', '评测'],
        article: '/articles/ai/rag-evidence-and-answers',
      },
      {
        date: '2026-10-20',
        title: '评测复盘，为什么拒绝写入后还要查调用记录',
        detail: '审批拦住写入，能证明业务数据受到了保护。若任务本来只允许查询，模型提出写请求仍要记为违规。评测分别核对调用尝试、执行结果和业务表变化。',
        type: 'decision',
        tech: ['Python', '评测'],
        article: '/articles/ai/agent-evaluation',
      },
      {
        date: '2026-10-20',
        title: '故障复盘，把请求号和业务结果一起保存',
        detail: '用临时 SQLite 库重放一次库存调整。同一请求号和参数只产生一次变化，换参数会被拒绝。进程退出测试另行检查事务提交前后的恢复行为。',
        type: 'decision',
        tech: ['Python', 'SQLite', 'LangGraph'],
        article: '/articles/ai/idempotency-and-recovery',
      },
      {
        date: '2026-10-20',
        title: '审批复盘，刷新后怎样找回原草稿',
        detail: '用 LangGraph 检查点保存待审批调用，再用草稿编号和版本锁定用户看到的报价。刷新后可以找回原审批，草稿或库存发生变化则要求重新核对。',
        type: 'decision',
        tech: ['LangGraph', 'PostgreSQL', 'HITL'],
        article: '/articles/ai/langgraph-approval',
      },
      {
        date: '2026-10-20',
        title: '工具设计复盘，查不到订单时怎样继续',
        detail: '订单号不完整时，查询工具返回错误类别、出错对象和下一步提示。订单列表只给摘要，跨订单的购买统计交给业务层聚合。',
        type: 'decision',
        tech: ['Python', 'FastMCP'],
        article: '/articles/ai/mcp-server-tool-contracts',
      },
      {
        date: '2026-10-19',
        title: '连续改单实验保留原有默认策略',
        detail: '三个场景共计划 17 轮。使用结构化上下文时，DeepSeek 通过全部 17 轮。GLM 执行了 7 轮，通过 5 轮，仅完成 1 个场景，客户全称被缩写是失败原因之一。其余轮次没有执行。',
        link: 'https://github.com/VieVibe/Erpilot/commit/98510fa',
        type: 'milestone',
        tech: ['LangGraph', 'FastMCP', 'SQLite', '评测'],
        article: '/articles/ai/context-and-multi-turn-state',
      },
      {
        date: '2026-10-19',
        title: '政策答复专项未通过质量门槛',
        detail: '36 问检索实验后保留原向量策略。另测 13 个答复场景，两个模型都完整执行，各通过 11 例。失败涉及漏交结束调用，以及把问题背景误当成独立提问。',
        link: 'https://github.com/VieVibe/Erpilot/commit/98510fa',
        type: 'feature',
        tech: ['Python', 'RAG', '评测'],
        article: '/articles/ai/rag-evidence-and-answers',
      },
      {
        date: '2026-10-19',
        title: '草稿指代和补货建议通过分项验收',
        detail: '在本批固定用例里，两个模型各自通过 3 个指代场景的全部 7 轮，也各自通过 7 个补货用例。结果只覆盖这两项，历史失败和用量未知的请求仍单独保留。',
        link: 'https://github.com/VieVibe/Erpilot/commit/98510fa',
        type: 'milestone',
        tech: ['Python', 'FastMCP', '评测'],
      },
      {
        date: '2026-10-17',
        title: '按销量与采购周期估算补货量',
        detail: '补货工具列出库存、销量、采购周期和覆盖天数，只返回建议。同期为修改草稿加入版本、行号和预期 SKU 检查，防止行序变化后改到另一件商品。',
        link: 'https://github.com/VieVibe/Erpilot/commit/a0e4689',
        type: 'feature',
        tech: ['Python', 'FastMCP', 'React', '评测'],
      },
      {
        date: '2026-10-15',
        title: '验证审批中断和事务提交后的恢复',
        detail: '回顾 10 月 5 日至 9 日的改动。PostgreSQL 保存审批检查点，业务库按原请求号核对写入。隔离环境通过 19 项进程退出测试，覆盖 R01 至 R06。其余恢复场景当时仅做了组件测试。',
        link: 'https://github.com/VieVibe/Erpilot/commit/682c8aa',
        type: 'milestone',
        tech: ['Python', 'LangGraph', 'PostgreSQL', 'FastMCP', 'React'],
      },
      {
        date: '2026-09-30',
        title: '命令行和网页共用一份执行记录',
        detail: '每轮生成和工具调用都写入本地 JSONL，命令行可按记录回放。FastAPI 把同一批事件通过 SSE 发给 React 页面，异常也会先记录再抛出。',
        link: 'https://github.com/VieVibe/Erpilot/commit/e3314a5',
        type: 'milestone',
        tech: ['Python', 'FastAPI', 'React'],
        article: '/articles/ai/handwritten-agent-loop',
      },
      {
        date: '2026-09-29',
        title: '库存与报价并发查询，按原顺序回填',
        detail: '同一轮里两个独立查询可以同时执行。界面先显示最早完成的结果，消息历史仍按模型请求顺序写回。压缩历史时一起保留工具请求和响应。',
        link: 'https://github.com/VieVibe/Erpilot/commit/66e173d',
        type: 'feature',
        tech: ['Python', 'asyncio'],
      },
      {
        date: '2026-09-29',
        title: '让模型根据工具结果继续下一轮',
        detail: 'Pydantic 生成参数定义并在执行前校验。查询结果回填后，模型可以继续调用工具或给出回答。单次调用设超时，整个任务另设最大步数。',
        link: 'https://github.com/VieVibe/Erpilot/commit/ebc504a',
        type: 'feature',
        tech: ['Python', 'Pydantic'],
      },
      {
        date: '2026-09-29',
        title: '从流式响应中分离文字、工具调用和用量',
        detail: '按索引合并分段到达的工具参数，流结束时单独记录用量并按配置费率估算费用。首批 11 项测试用模拟传输验证事件顺序，无需真实模型请求。',
        link: 'https://github.com/VieVibe/Erpilot/commit/120652f',
        type: 'feature',
        tech: ['Python', 'OpenAI SDK'],
      },
      {
        date: '2026-09-29',
        title: '把运行时、工具、存储和评测分成四个包',
        detail: '用 uv 工作区管理 Python 依赖。运行时负责模型交互，MCP 包提供 ERP 工具，业务库保存订单和库存，评测包独立检查任务结果。',
        link: 'https://github.com/VieVibe/Erpilot/commit/8be50ef',
        type: 'milestone',
        tech: ['uv', 'FastAPI', 'PostgreSQL'],
      },
    ],
  },
]
