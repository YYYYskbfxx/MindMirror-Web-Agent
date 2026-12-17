<p align="center"><img src="images/icon.svg" alt="MindMirror 心境品牌图标" width="72"></p>

# MindMirror 心境｜CBT 社交媒体反思 Agent 与八天对话练习

<strong>MindMirror（心境）</strong> 是一个基于认知行为疗法（CBT）理念的八天社交媒体反思 Web Agent 原型，面向希望理解并调整社交媒体使用习惯的年轻用户。项目使用原生 HTML、CSS、JavaScript 与 Node.js，通过火山方舟 DeepSeek 模型完成多角色对话编排，支持每日反思、CBT 工具选择、阶段推进和历史旅程保存。

<strong>English:</strong> MindMirror is a CBT-informed, eight-day social-media reflection web agent prototype. It combines a three-role DeepSeek workflow, guided daily conversations, and local journey history. MindMirror is a self-help interaction prototype, not a medical device, diagnostic tool, crisis service, or clinically validated treatment.

<strong>[阅读产品案例](https://yyyyskbfxx.github.io/AI-Demo/mindmirror-project.html)</strong> · <strong>[查看静态对话界面](https://yyyyskbfxx.github.io/AI-Demo/mindmirror.html#session)</strong> · <strong>[阅读技术架构](ARCHITECTURE.md)</strong>

> 项目状态：可运行的个人反思 Agent 原型，尚未验证长期使用效果。README 更新于 2026-12-17。

## 项目概览

| 项目 | 说明 |
| --- | --- |
| 目标用户 | 希望反思社交媒体使用习惯的年轻用户 |
| 核心任务 | 从具体使用情境出发，识别情绪、自动想法与其他可能解释 |
| 练习周期 | 第 1 天引导，第 2–7 天每日反思，第 8 天回顾 |
| CBT 工具 | 证据探测器、可能性放大镜、视角转换 |
| 技术栈 | 原生 HTML、CSS、JavaScript、Node.js 18+ |
| 模型接入 | 火山方舟 Chat API，默认示例为 DeepSeek-V4.1-Flash 经济版 |
| 数据保存 | 本地 Node 服务在 `data/` 中按匿名浏览器 Cookie 保存 JSON 记录 |
| 输入方式 | 文字对话，不调用音频模型 |

## Three.js 动态视觉与可访问性

首页使用随仓库本地打包的 Three.js 0.187.0 渲染“思绪星点与连接”：星点缓慢浮动，核心几何体轻微呼吸，指针移动时产生柔和视差。核心对话和表单仍使用可访问的 DOM，而不是改成全 3D 界面。

系统遵循 `prefers-reduced-motion`；用户要求减少动态效果时只渲染静态画面。WebGL 不可用时场景会自动隐藏，不影响八天练习、历史记录或风险暂停流程。Three.js MIT 许可证见 [`vendor/THREE-LICENSE.txt`](vendor/THREE-LICENSE.txt)。

## MindMirror 如何工作

1. <strong>理解具体情境。</strong> 用户从一次真实的社交媒体使用经历开始，而不是只记录屏幕时长。
2. <strong>识别想法与情绪。</strong> 每日对话围绕使用时长、关键时刻、自动想法和可能的替代解释展开。
3. <strong>选择合适的 CBT 工具。</strong> 自我否定或非黑即白可进入证据探测器；揣测他人想法可探索其他解释；自责或人际视角局限可尝试视角转换。
4. <strong>由用户决定节奏。</strong> 用户可以结束或继续当天对话，也可以开启新旅程并回看历史记录。
5. <strong>保存每日状态。</strong> 服务端以 Asia/Shanghai 日期计算八天阶段，保存当天消息、工具状态、完成状态和时间戳。

## 三角色 Agent 架构

每条用户消息最多触发三次模型调用：

- <strong>情境理解角色：</strong>概括具体经历、情绪和当前诉求，不直接回复用户。
- <strong>CBT 策略角色：</strong>从资料库选择一项工具和一个低负担的下一步。
- <strong>对话整合角色：</strong>读取用户原话、近期对话及两份内部分析，生成唯一可见回复并决定焦点、工具状态和阶段推进。

前两个角色并行执行；即使内部分析失败，整合角色仍会依据用户原话生成回复。多角色编排有助于分离理解与策略判断，但也会增加 Token 消耗和等待时间。详细状态设计见 [ARCHITECTURE.md](ARCHITECTURE.md)，提示词与模型调用见 [`server.mjs`](server.mjs)，前端交互见 [`app.js`](app.js)。

## 公开预览与实时模型版的区别

| 能力 | 静态界面预览 | 本仓库 Node 服务 |
| --- | --- | --- |
| 查看最新版界面 | 支持 | 支持 |
| 实时 DeepSeek 对话 | 不支持 | 配置方舟 API Key 后支持 |
| 八天阶段与每日状态 | 静态展示 | 支持 |
| 历史旅程保存 | 不保存 | 保存在本机 `data/` |
| 无模型 Key 时的行为 | 可浏览静态内容 | 输入框不可用，不伪造理解用户的固定回复 |

## 页面设计与功能

以下界面截自本仓库运行中的 Node 页面，点击图片可查看完整尺寸。对话截图使用虚构示例输入与实际模型回复，不包含已有用户对话。

### 八天旅程与阶段入口

<p align="center"><a href="images/journey-home.png"><img src="images/journey-home.png" alt="MindMirror 心境的八天旅程首页显示当前阶段、日期和继续练习入口" width="780"></a></p>

- <strong>旅程首页：</strong>呈现当前天数、日期和继续练习入口。
- <strong>阶段说明：</strong>第 1 天引导、第 2–7 天反思、第 8 天回顾。
- <strong>历史对话：</strong>按旅程和日期查看记录；开启新对话不会读取旧旅程内容。

### 每日对话与 CBT 引导

<p align="center"><a href="images/daily-conversation.png"><img src="images/daily-conversation.png" alt="MindMirror 心境的每日对话页显示引导进度、CBT 工具状态和模型回复" width="780"></a></p>

- <strong>左侧引导：</strong>显示对话焦点、阶段进度与 CBT 工具状态。
- <strong>主对话区：</strong>用户消息发送后立即出现，随后显示生成状态与模型回复。
- <strong>当日控制：</strong>支持结束今天、继续今天和开启新对话。

## 快速开始

需要 <strong>Node.js 18 或更高版本</strong>。不需要执行 `npm install` 或安装前端框架；Three.js 已随仓库本地打包。

```bash
git clone https://github.com/YYYYskbfxx/MindMirror-Web-Agent.git
cd MindMirror-Web-Agent
cp .env.example .env
npm start
```

Windows 用户可手动复制 `.env.example` 为 `.env`。打开 `http://127.0.0.1:5201`。

在 [火山方舟 API Key 管理](https://ark.volcengine.com/region:cn-beijing/apikey)创建 Key，并在[开通管理](https://ark.volcengine.com/region:cn-beijing/endpoint)确认模型已开通，然后填写 `.env`：

```dotenv
ARK_API_KEY=你的火山方舟_API_Key
ARK_BASE_URL=https://ark.cn-beijing.volces.com/api/v3
ARK_MODEL=deepseek-v4-1-flash-economy-261017
PORT=5201
HOST=127.0.0.1
```

如果账号使用其他模型或推理接入点，请将 `ARK_MODEL` 改为控制台提供的准确 ID。保存后重启服务。接口格式见[火山方舟 OpenAI 兼容说明](https://docs.volcengine.com/docs/ark/compatible-with-openai-sdk?lang=zh)，可用模型以[官方模型列表](https://docs.volcengine.com/docs/ark/model-list?lang=zh)和账号控制台为准。

<strong>不要提交 `.env`。</strong> API Key 只应由服务端读取，不能写入网页、仓库或聊天消息。

## 数据、隐私与安全边界

- `data/` 保存敏感的个人反思内容，不应提交或公开。清理浏览器 Cookie 会失去原记录访问入口，换设备不会自动同步。
- 正式公开部署前，需要受控数据库、明确用户身份、访问控制、数据删除机制和模型用量限制。
- MindMirror 不是心理治疗、诊断或紧急支持服务，不承诺疗效。命中部分自伤关键词后，服务端会保存 `safetyPaused` 状态并停止常规练习；只有用户主动点击“继续今天”才恢复。关键词规则不能识别所有风险，也不能替代专业评估或危机干预。
- 项目依据项目方提供的研究初稿第 3.2–3.4 节及访谈、讨论组织流程；尚未取得原系统完整 Prompt，因此不能声称与原 Agent 完全一致。
- CBT 工具资料记录于 [`knowledge.json`](knowledge.json)，参考 [NHS 思维记录练习](https://www.nhs.uk/every-mind-matters/mental-wellbeing-tips/self-help-cbt-techniques/thought-record/)与 [CCI Thought Diary 资源](https://cci.health.wa.gov.au/Resources/For-Clinicians/Anxiety)。

## 常见问题 FAQ

### MindMirror 是医疗或心理治疗产品吗？

不是。MindMirror 是基于 CBT 理念的个人反思交互原型，不进行诊断、不提供治疗，也没有经过临床效果验证。

### 公开预览会保存我的对话吗？

不会。公开链接是静态界面预览。只有运行本仓库的 Node 服务后，对话和旅程状态才会保存到本机 `data/`。

### 为什么一轮对话最多调用三次模型？

情境理解和 CBT 策略两个角色先并行分析，对话整合角色再生成用户可见回复。这种架构让任务分工更清楚，但成本和延迟高于单模型调用。

### 没有 API Key 可以体验吗？

可以查看公开静态界面和本地页面，但不能进行实时模型对话。未配置 Key 时，Node 版会禁用输入框，不会生成假装理解用户的固定回复。

## 相关项目

- [AI-Demo 产品原型作品集](https://github.com/YYYYskbfxx/AI-Demo)
- [Research Copilot：证据可追溯的用户研究工作台](https://github.com/YYYYskbfxx/Research-Copilot)
- [Tripwise：旅行路线规划与行中 Plan B 原型](https://github.com/YYYYskbfxx/Tripwise)
