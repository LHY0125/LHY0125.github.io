export const siteConfig = {
  name: "刘航宇",
  title: "系统工具 / 全栈开发 / 深度学习实践",
  description:
    "刘航宇的个人作品集 — 河南理工大学计算机学院 2024 级本科生，专注系统工具、全栈开发与深度学习实践。",
  accentColor: "#1d4ed8",
  social: {
    email: "3364451258@qq.com",
    github: "https://github.com/LHY0125",
    blog: "https://blog.liuhangyv.top",
    gitea: "https://lhy-git.liuhangyv.top",
  },
  aboutMe:
    "我是刘航宇，河南理工大学计算机学院 2024 级本科生，习惯把项目从底层做到上线：用 C17 + LLVM-C 写编译器，用 Rust + Tauri 2 构建桌面应用与 CLI 工具，用 React / Vue 3 / FastAPI / Spring Boot 搭建 Web 平台，也用 PyTorch / XGBoost 做深度学习实践。日常在多台云服务器和绿联 NAS 上维护 Docker、FRP、OpenResty 与自托管服务。",
  skills: [
    "Rust",
    "C",
    "Python",
    "TypeScript",
    "Java",
    "Go",
    "Tauri 2",
    "React",
    "Vue 3",
    "Spring Boot",
    "PyTorch",
    "Docker",
  ],
  projects: [
    {
      name: "PathEditor",
      description:
        "Windows 系统环境变量（PATH）可视化管理工具：19 条顶层命令，CLI + GUI 共用核心；注册表为唯一真相源，SQLite 记录历史、备份与检索；848 项测试 + 59 项 Playwright E2E。",
      link: "https://github.com/LHY0125/PathEditor",
      skills: ["Rust", "Tauri 2", "React 19", "SQLite"],
    },
    {
      name: "ugreen-nas-cli",
      description:
        "绿联 UGOS Pro OpenCLI 命令行客户端，面向 AI Agent 的只读优先设计：stdout 仅输出 JSON，退出码语义稳定，schema 由 build.rs 校验并嵌入二进制。",
      link: "https://github.com/LHY0125/ugreen-nas-cli",
      skills: ["Rust", "CLI", "JSON Schema"],
    },
    {
      name: "UGNoteTool",
      description:
        "绿联云笔记 .ugnote ⇄ Markdown 双向无损转换工具：逆向容器结构、校验和与 Tiptap 块模型；纯标准库实现，零第三方运行时依赖。",
      link: "https://github.com/LHY0125/UGNoteTool",
      skills: ["Python", "CLI"],
    },
    {
      name: "Gobang-Game",
      description:
        "五子棋桌面应用：本地双人 / Alpha-Beta 人机（开局库、VCF/VCT）/ 网络对战 / 棋谱回放，覆盖 71 项测试。",
      link: "https://github.com/LHY0125/Gobang-Game",
      skills: ["Rust", "Tauri 2", "React 19"],
    },
    {
      name: "lstm-sentiment-system",
      description:
        "基于 LSTM 的中文网络评论情感分类系统，提供在线演示：模型训练、评论情感预测与前端可视化。",
      link: "https://github.com/LHY0125/lstm-sentiment-system",
      skills: ["PyTorch", "Flask", "React"],
    },
    {
      name: "graphics-lab",
      description:
        "计算机图形学课设：自编 CPU 光栅化与光线跟踪，覆盖 14 项绘制要求，不使用图形 API / WebGL；Rust + Tauri 2 + Vue 3 桌面界面。",
      link: "https://github.com/LHY0125/graphics-lab",
      skills: ["Rust", "Tauri 2", "Vue 3"],
    },
  ],
  experience: [
    {
      company: "焦作市公安局信访处",
      title: "软件开发实习生",
      dateRange: "2026.07 - 2026.08",
      bullets: [
        "参与信访电子化系统开发，与 2 人团队分期交付信访件流转、研判、督办、归档与统计分析平台",
        "后端采用 Java 21 + Spring Boot + PostgreSQL + Redis，前端采用 Vue 3",
      ],
    },
    {
      company: "大学生人工智能协会",
      title: "比赛部部长",
      dateRange: "2025.10 - 2026.09",
      bullets: [
        "组织竞赛培训与组队，协助协会成员参加多项人工智能类学科竞赛",
        "获评校“优秀学生社团干部”",
      ],
    },
  ],
  education: [
    {
      school: "河南理工大学",
      degree: "计算机学院 · 2024 级本科生（大三）",
      dateRange: "2024 - 至今",
      achievements: [
        "主修：C 语言、数据结构、计算机组成原理、人工智能、数据库系统、自然语言处理、计算机图形学",
        "大学生创新创业训练计划重点项目负责人：储能大模型安全预警（编号 202610460081）",
        "获一带一路暨金砖国家技能发展与技术创新大赛厦门国际赛人工智能融合应用赛道国家级二等奖、三等奖；第二十八届中国机器人及人工智能大赛河南省选拔赛二等奖",
        "CET-4 433",
      ],
    },
  ],
};
