# 豪豪ID (HaohaoID) — 花体字形与游戏昵称工坊

零外部构建依赖的纯静态 Unicode 花体字形生成与游戏昵称长度精修工具。支持实时抽卡、成品花体 1:1 逆向拆键、单字锁字替换、游戏改名 UTF-16 限长校验与一键 2U→1U 省位压缩，内置 58 套跨语系风格字库与本地收藏夹。

## 目录结构

```text
HaohaoID/
├── index.html             # 语义化页面入口（零内联 style）
├── styles/
│   ├── tokens.css         # 浅色工坊 / 暗夜字厂双主题设计变量
│   └── main.css           # 模块化样式与无障碍状态类
├── src/
│   ├── main.js            # 应用启动与事件编排
│   ├── state.js           # 状态管理、撤销栈与 localStorage 持久化
│   ├── core/
│   │   ├── unicode.js     # 单例 Intl.Segmenter 与 UTF-32/UTF-16/UTF-8 遥测
│   │   ├── decoder.js     # 成品花体 1:1 逆向解码与主字库识别
│   │   └── generator.js   # 字形转换、8 连抽引擎、BMP 1U 压缩与配方切换
│   ├── data/
│   │   ├── maps.js        # 修正后的 38 套 Unicode 异体字典与 1U BMP 映射
│   │   ├── recipes.js     # 策略表驱动的抽卡配方池
│   │   └── presets.js     # 58 套跨语系字库预设
│   └── ui/
│       ├── clipboard.js   # 现代 Clipboard API + 降级复制 + 按钮就地反馈
│       ├── gachaView.js   # 八连抽标本舱视图
│       ├── workbenchView.js # 单字锁字精修台（键帽轨道、替换抽屉、可折叠码位 X-Ray）
│       ├── catalogView.js # 58 语系字库总表视图
│       └── favoritesView.js # 本地持久化收藏夹抽屉
└── tests/
    └── core.test.mjs      # 核心引擎与字典完整性的 Node 自动化单元测试
```

## 本地运行与测试

由于采用原生 ES Modules，请通过本地静态服务器打开（或直接部署到 GitHub Pages）：

```bash
# 本地预览
python3 -m http.server 8080
# 打开 http://localhost:8080

# 运行核心单元测试
node --test tests/core.test.mjs
```

## 本次重构核心改进

1. **仓库与工程规范**：告别单文件 2,822 行塞进 `README.md` 的做法，按 `styles/`、`src/core/`、`src/data/`、`src/ui/` 清晰分层，移除运行时 Tailwind CDN 与 100+ 处内联样式。
2. **修复 6 处数据与逻辑 Bug**：修复 `sansItalic` 小写 `y`（`🆈→𝘺`）、`sansRegular` 小写 `v`（`𝖛→𝗏`）、`armenian` 缺失 `Z`、`superscript` 波斯数字 `۹`、空格槽位码位写死、倒置预设载入精修台字母错位等问题。
3. **页面降噪与视觉精修**：合并重复输入框与重复抽卡按钮，精简卡片编码噪音为直观限长徽章，默认折叠极客 X-Ray 面板，新增撤销栈与 `localStorage` 收藏/偏好持久化。
