# What If - 如果当初，会怎样

> 人生是一场选择，你只能走一条路。探索另一条路的可能性。

![What If Preview](https://via.placeholder.com/1200x630/2563EB/ffffff?text=What+If)

## 核心理念

**What If** 是一个人生选择模拟器。每天给你一道人生的选择题，让你在 A/B 两个选项中做出决定，然后展示你选择的人生轨迹。

更重要的是：你可以看到另一条你没走的路。

## 设计风格

- **Notion 风**：极简、留白、高级感
- **配色**：黑白灰 + 单色点缀（蓝色 #2563EB）
- **字体**：Inter + 思源黑体
- **动效**：微妙的悬停、点击、过渡动画

## 功能特性

### 1. 每日题目
- 紧跟社会热点：裁员潮、房价、AI焦虑、35岁危机
- 每道题包含详细的背景故事
- 两个选项都有真实的人生结局

### 2. 选择与结局
- 做出选择后，查看你选择的人生轨迹
- 时间线展示：第1年、第3年、第5年、第10年
- 真实、复杂、有转折的结局

### 3. 解锁彼岸
- 看完广告解锁另一条路
- 两条路都看完，才能真正理解选择的意义

### 4. 参与统计
- 实时显示参与人数
- 了解有多少人做了相同的选择

## 技术栈

- **前端**：Next.js 16 + React 19 + TypeScript
- **样式**：Tailwind CSS 4
- **字体**：Inter + Noto Sans SC
- **部署**：Vercel

## 项目结构

```
what-if/
├── public/
│   └── favicon.svg
├── src/
│   ├── app/
│   │   ├── globals.css      # Notion 风格样式
│   │   ├── layout.tsx       # 根布局
│   │   └── page.tsx         # 主页面
│   └── data/
│       └── questions.ts     # 题目数据
├── package.json
├── tsconfig.json
└── README.md
```

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 启动生产服务器
npm start
```

## 数据结构

```typescript
interface Question {
  id: string;
  title: string;
  background: string;  // 背景故事（200-300字）
  optionA: {
    text: string;
    ending: Ending;
  };
  optionB: {
    text: string;
    ending: Ending;
  };
  tags: string[];
}

interface Ending {
  year1: string;  // 第1年
  year3: string;  // 第3年
  year5: string;  // 第5年
  year10: string; // 第10年
}
```

## 设计参考

- **Notion** - 简洁和留白
- **Apple** - 排版和字体
- **Medium** - 阅读体验
- **Linear** - 现代感

## License

MIT
