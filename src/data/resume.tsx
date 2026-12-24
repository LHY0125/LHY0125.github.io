import { Icons } from "@/components/icons";
import { HomeIcon } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Python } from "@/components/ui/svgs/python";
import { Golang } from "@/components/ui/svgs/golang";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Docker } from "@/components/ui/svgs/docker";
import { Java } from "@/components/ui/svgs/java";
import { Rust } from "@/components/ui/svgs/rust";
import { C } from "@/components/ui/svgs/c";
import { Vue } from "@/components/ui/svgs/vue";
import { Pytorch } from "@/components/ui/svgs/pytorch";
import type { ReactNode } from "react";

type HackathonLink = {
  title: string;
  icon: ReactNode;
  href: string;
};

type Hackathon = {
  title: string;
  dates: string;
  location: string;
  description: string;
  image: string;
  links: HackathonLink[];
};

export const DATA = {
  name: "刘航宇",
  initials: "LHY",
  url: "https://lhy0125.github.io",
  location: "河南 · 焦作",
  locationLink: "https://www.hpu.edu.cn",
  description:
    "河南理工大学计算机学院 2024 级本科生 · 系统工具 / 全栈开发 / 深度学习实践",
  summary:
    "我是刘航宇，河南理工大学计算机学院 2024 级本科生，习惯把项目从底层做到上线：用 C17 + LLVM-C 写编译器，用 Rust + Tauri 2 构建桌面应用与 CLI 工具，用 React / Vue 3 / FastAPI / Spring Boot 搭建 Web 平台，也用 PyTorch / XGBoost 做深度学习实践。\n\n日常在多台云服务器和绿联 NAS 上维护 Docker、FRP、OpenResty 与自托管服务，持续维护多个开源项目。",
  avatarUrl: "/avatar.jpg",
  skills: [
    { name: "Rust", icon: Rust },
    { name: "C", icon: C },
    { name: "Python", icon: Python },
    { name: "TypeScript", icon: Typescript },
    { name: "Java", icon: Java },
    { name: "Go", icon: Golang },
    { name: "React", icon: ReactLight },
    { name: "Vue 3", icon: Vue },
    { name: "PyTorch", icon: Pytorch },
    { name: "Docker", icon: Docker },
    { name: "PostgreSQL", icon: Postgresql },
  ],
  navbar: [{ href: "/", icon: HomeIcon, label: "首页" }],
  contact: {
    email: "3364451258@qq.com",
    tel: "",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/LHY0125",
        icon: Icons.github,
        navbar: true,
      },
      博客: {
        name: "博客",
        url: "https://blog.liuhangyv.top",
        icon: Icons.globe,
        navbar: true,
      },
      Gitea: {
        name: "个人 Gitea",
        url: "https://lhy-git.liuhangyv.top",
        icon: Icons.gitBranch,
        navbar: true,
      },
      邮箱: {
        name: "邮箱",
        url: "mailto:3364451258@qq.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },
  work: [
    {
      company: "焦作市公安局信访处",
      href: "",
      badges: [],
      location: "河南 · 焦作",
      title: "软件开发实习生",
      logoUrl: "/icons/briefcase.svg",
      start: "2026.07",
      end: "2026.08",
      description:
        "参与信访电子化系统开发，与 2 人团队分期交付信访件流转、研判、督办、归档与统计分析平台。后端采用 Java 21 + Spring Boot + PostgreSQL + Redis，前端采用 Vue 3。",
    },
    {
      company: "大学生人工智能协会",
      href: "",
      badges: [],
      location: "河南理工大学",
      title: "比赛部部长",
      logoUrl: "/icons/briefcase.svg",
      start: "2025.10",
      end: "2026.09",
      description:
        "组织竞赛培训与组队，协助协会成员参加多项人工智能类学科竞赛；获评校“优秀学生社团干部”。",
    },
  ],
  education: [
    {
      school: "河南理工大学",
      href: "https://www.hpu.edu.cn",
      degree: "计算机学院 · 2024 级本科生（大三）",
      logoUrl: "/icons/school.svg",
      start: "2024",
      end: "至今",
    },
  ],
  projects: [
    {
      title: "PathEditor",
      href: "https://github.com/LHY0125/PathEditor",
      dates: "2026.03 - 持续维护",
      active: true,
      description:
        "Windows 系统环境变量（PATH）可视化管理工具：19 条顶层命令，CLI + GUI 共用核心；注册表为唯一真相源，SQLite 记录历史、备份与检索；848 项测试 + 59 项 Playwright E2E。",
      technologies: ["Rust", "Tauri 2", "React 19", "SQLite"],
      links: [
        {
          type: "源码",
          href: "https://github.com/LHY0125/PathEditor",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/pathEditor.png",
      video: "",
    },
    {
      title: "ugreen-nas-cli",
      href: "https://github.com/LHY0125/ugreen-nas-cli",
      dates: "2026.11 - 持续维护",
      active: true,
      description:
        "绿联 UGOS Pro OpenCLI 命令行客户端，面向 AI Agent 的只读优先设计：stdout 仅输出 JSON，退出码语义稳定，schema 由 build.rs 校验并嵌入二进制。",
      technologies: ["Rust", "CLI", "JSON Schema"],
      links: [
        {
          type: "源码",
          href: "https://github.com/LHY0125/ugreen-nas-cli",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/ugreen-nas-cli.png",
      video: "",
    },
    {
      title: "UGNoteTool",
      href: "https://github.com/LHY0125/UGNoteTool",
      dates: "2026.09 - 2026.10",
      active: true,
      description:
        "绿联云笔记 .ugnote ⇄ Markdown 双向无损转换工具：逆向容器结构、校验和与 Tiptap 块模型；纯标准库实现，零第三方运行时依赖。",
      technologies: ["Python", "CLI"],
      links: [
        {
          type: "源码",
          href: "https://github.com/LHY0125/UGNoteTool",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/ugnote-tool.png",
      video: "",
    },
    {
      title: "Gobang-Game",
      href: "https://github.com/LHY0125/Gobang-Game",
      dates: "2025.04 - 持续维护",
      active: true,
      description:
        "五子棋桌面应用：本地双人 / Alpha-Beta 人机（开局库、VCF/VCT）/ 网络对战 / 棋谱回放，覆盖 71 项测试。",
      technologies: ["Rust", "Tauri 2", "React 19"],
      links: [
        {
          type: "源码",
          href: "https://github.com/LHY0125/Gobang-Game",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/gobang-game.png",
      video: "",
    },
    {
      title: "lstm-sentiment-system",
      href: "https://github.com/LHY0125/lstm-sentiment-system",
      dates: "2026.11 - 持续维护",
      active: true,
      description:
        "基于 LSTM 的中文网络评论情感分类系统，提供在线演示：模型训练、评论情感预测与前端可视化。",
      technologies: ["PyTorch", "Flask", "React"],
      links: [
        {
          type: "源码",
          href: "https://github.com/LHY0125/lstm-sentiment-system",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "演示",
          href: "https://senti-lstm.liuhangyv.top",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/lstm-sentiment.png",
      video: "",
    },
    {
      title: "graphics-lab",
      href: "https://github.com/LHY0125/graphics-lab",
      dates: "2026.12",
      active: true,
      description:
        "计算机图形学课设：自编 CPU 光栅化与光线跟踪，覆盖 14 项绘制要求，不使用图形 API / WebGL；Rust + Tauri 2 + Vue 3 桌面界面。",
      technologies: ["Rust", "Tauri 2", "Vue 3"],
      links: [
        {
          type: "源码",
          href: "https://github.com/LHY0125/graphics-lab",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/graphics-lab.png",
      video: "",
    },
  ],
  hackathons: [
    {
      title: "一带一路暨金砖国家技能发展与技术创新大赛（厦门国际赛）",
      dates: "2026.04",
      location: "人工智能融合应用赛道",
      description: "获国家级二等奖（深瞳智钻）、国家级三等奖（古韵智探）。",
      image: "/icons/trophy.svg",
      links: [],
    },
    {
      title: "第二十八届中国机器人及人工智能大赛河南省选拔赛",
      dates: "2026.06",
      location: "河南省选拔赛",
      description: "获二等奖、优秀奖。",
      image: "/icons/trophy.svg",
      links: [],
    },
    {
      title: "河南人工智能创新大赛（大学组）",
      dates: "2025.12",
      location: "河南",
      description: "获二等奖。",
      image: "/icons/trophy.svg",
      links: [],
    },
    {
      title: "第 19 届中国大学生计算机设计大赛河南省级赛",
      dates: "2026.05",
      location: "河南",
      description: "获三等奖。",
      image: "/icons/trophy.svg",
      links: [],
    },
    {
      title: "大学生创新创业训练计划重点项目 · 储能大模型安全预警",
      dates: "2026",
      location: "项目负责人 · 编号 202610460081",
      description:
        "负责项目整体推进，聚焦储能电池热失控早期预警与安全预警大模型应用。",
      image: "/icons/trophy.svg",
      links: [],
    },
  ] as Hackathon[],
} as const;
