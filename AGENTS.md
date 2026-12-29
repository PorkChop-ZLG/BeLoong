# 『化龍』BeLoong 工作指南

本仓库根目录是 Minecraft 1.21.1 客户端实例，使用 NeoForge 和 Java 21。整合包围绕 Dragon Survival 深度定制龙族成长、化形、技能、财宝、任务与剧情。使用中文交流。

## 从哪里开始

先看 `git status -sb` 和任务涉及的文件，保留用户已有修改。以下路径相对实例根目录。

| 路径 | 内容 |
|---|---|
| `mods/`、`config/`、`defaultconfigs/` | 实际模组版本、模组配置、新世界默认配置 |
| `config/ftbquests/quests/` | 任务章节、奖励表及 `lang/*.snbt` |
| `kubejs/{startup_scripts,server_scripts,client_scripts}/` | 启动注册、配方与服务端事件、客户端逻辑 |
| `kubejs/data/`、`kubejs/assets/` | 数据覆盖、语言、模型、动画、贴图 |
| `kubejs/data/beloong/beloong/` | NPC、对话、剧情、财宝成长与范围等核心模组数据 |
| `config/paxi/`、`config/fancymenu/` | 全局数据包和资源包、菜单布局与素材 |
| `logs/`、`crash-reports/` | 运行日志和崩溃报告 |

## 技术路线与关联仓库

根据已有实现选择配置、数据包、资源包或 KubeJS。需要新增底层机制、事件处理或 Mixin 时再评估化龙核心。核心提供功能，整合包可以通过数据配置具体内容。

- 本机客户端位于 `D:\BeLoong\.minecraft\versions\BeLoong`。
- `D:\Minecraft\BeLoong-Core` 是核心模组源码。跨仓前阅读该仓的 AGENTS.md，分别核对源码、构建产物和实例实际加载的 JAR。
- `D:\Minecraft\BeLoong-Server` 是官方服务端，通常在整合包正式发布后更新，日常开发无需逐次同步。
- `D:\Minecraft\开源模组参考文件`、`D:\Minecraft\闭源模组解压文件` 默认只读。源码与安装版本可能不同，必要时核对实际 JAR。模型工程可查 `D:\Minecraft\Models`。

## 按任务查文档

- 龙种、成长与技能见 [魔改总结](docs/龙之生存魔改总结.md)、[附属适配](docs/【龙之生存】附属模组适配准则.md)、[成长阶段](docs/龙之生存成长阶段总结.md)、[技能数值](docs/【化龙】龙之生存技能数值设计文档.md)。
- 化形与动画见 [龙娘化形](docs/【化龙】龙娘化形设计.md)、[自定义模型](docs/【龙之生存】自定义模型总结.md)、[YSM 映射](docs/【化龙】龙之生存与YSM模型动画映射.md)。
- 平衡见 [武器](docs/【化龙】武器数值设计文档.md)、[盔甲](docs/【化龙】盔甲数值设计文档.md)、[Boss](docs/【化龙】Boss数值设计文档.md)。剧情见 [剧情库](docs/story/README.md)。
- 玩家可见文本沿用所在模块的语言文件和[术语词库](docs/localization/多语言术语词库.md)，同步相应语言。路径和翻译基准见 [贡献指南](CONTRIBUTING.md#zh-cn)。

## 收尾

遵循 [文档目录规范](docs/README.md)，AI 方案、计划与交接放在 `docs/plans/`。旧资料与现状不符时以当前文件、运行版本和实测为准。区分静态检查、开发环境验证和整合包实机验收。分别说明各仓改动，未经要求不提交、推送或发布。
