# 参与『化龍』开发 / Contributing to BeLoong

[简体中文](#zh-cn) · [English](#en) · [README](README.md)

<a id="zh-cn"></a>

## 如何参与

问题反馈、翻译纠错和建议统一使用 [GitHub Issues](https://github.com/PorkChop-ZLG/BeLoong/issues)。提交前可以先搜索已有讨论。如果准备调整多个龙种的平衡或改写一条任务线，建议先开 Issue 说明目标和影响范围。

### 选择仓库

- 客户端配置、任务、KubeJS、数据包、资源和翻译提交到[整合包仓库](https://github.com/PorkChop-ZLG/BeLoong)。
- Java 机制、Mixin 和核心模组自带的语言文件提交到[化龙核心](https://github.com/PorkChop-ZLG/BeLoong-Core)。
- 服务端专用配置和开服说明提交到[化龙服务端](https://github.com/PorkChop-ZLG/BeLoong-Server)。

### 翻译与校对

| 内容 | 文件位置 | 翻译基准 |
|---|---|---|
| FTB Quests 任务 | `config/ftbquests/quests/lang/` | `zh_cn.snbt` |
| NPC、剧情及对话 | `kubejs/assets/beloong/lang/` | `zh_cn.json` |
| 整合包自制物品、技能与提示 | `kubejs/assets/kubejs/lang/` | `zh_cn.json` |
| 第三方模组 | `kubejs/assets/<namespace>/lang/` | 模组的 `en_us.json`，已有改名以整合包为准 |

整合包维护简体中文、繁体中文、英语和越南语。可只贡献熟悉的语言。请参考[多语言术语词库](docs/localization/多语言术语词库.md)中的中、英、越对照，保留翻译键、任务 ID、占位符、换行和颜色代码。

### 内容与脚本

- **任务与剧情**　任务章节、奖励和依赖见 `config/ftbquests/quests/`。剧情设定参阅[剧情库](docs/story/README.md)，游戏内剧情数据位于 `kubejs/data/beloong/beloong/`。
- **脚本**　注册内容放在 `kubejs/startup_scripts/`，配方和服务端事件放在 `kubejs/server_scripts/`，客户端逻辑放在 `kubejs/client_scripts/`。参阅 [KubeJS 说明](kubejs/README.txt)。
- **数据与资源**　沿用现有命名空间，将数据放在 `kubejs/data/`，将贴图、模型、动画等放在 `kubejs/assets/`。独立数据包和资源包分别位于 `config/paxi/datapacks/` 和 `config/paxi/resourcepacks/`。
- **龙族与化形**　先阅读[附属模组适配准则](docs/【龙之生存】附属模组适配准则.md)和[自定义模型总结](docs/【龙之生存】自定义模型总结.md)。提交美术资源时请注明来源和使用许可。

### 提交 Pull Request

1. Fork 对应仓库，从目标分支创建工作分支，尽量让每个 PR 聚焦一个改动。
2. 检查差异，排除个人设置、存档、日志及无关的自动生成文件。
3. 在 PR 中写明改动目的、关联 Issue、验证环境和结果。未测试的部分请注明，视觉调整可附前后对比图。
4. 如果需要多个仓库配合，请互相链接 PR，并说明版本依赖及更新顺序。

---

<a id="en"></a>

## How to contribute

Use [GitHub Issues](https://github.com/PorkChop-ZLG/BeLoong/issues) for bugs, translation corrections, and suggestions. Search existing discussions first. For changes such as rebalancing several species or rewriting a quest line, consider opening an issue to discuss scope before starting.

### Choose a repository

- [BeLoong](https://github.com/PorkChop-ZLG/BeLoong) covers client configuration, quests, KubeJS, data packs, assets, and translations.
- [BeLoong Core](https://github.com/PorkChop-ZLG/BeLoong-Core) covers Java mechanics, Mixins, and translations shipped with the core mod.
- [BeLoong Server](https://github.com/PorkChop-ZLG/BeLoong-Server) covers server-specific configuration and setup instructions.

### Translation and proofreading

| Content | Location | Source |
|---|---|---|
| FTB Quests | `config/ftbquests/quests/lang/` | `zh_cn.snbt` |
| NPCs, story, and dialogue | `kubejs/assets/beloong/lang/` | `zh_cn.json` |
| Custom items, abilities, and tooltips | `kubejs/assets/kubejs/lang/` | `zh_cn.json` |
| Third-party mods | `kubejs/assets/<namespace>/lang/` | The mod’s `en_us.json`, respecting existing modpack overrides |

The pack includes Simplified Chinese, Traditional Chinese, English, and Vietnamese. Contributions in any one language are welcome. Consult the [Chinese, English, and Vietnamese glossary](docs/localization/多语言术语词库.md). Preserve translation keys, quest IDs, placeholders, line breaks, and formatting codes.

### Content and scripts

- **Quests and story** — Edit chapters, rewards, and dependencies in `config/ftbquests/quests/`. See the [story guide](docs/story/README.md) for lore and `kubejs/data/beloong/beloong/` for in-game story data.
- **Scripts** — Use `kubejs/startup_scripts/` for registration, `kubejs/server_scripts/` for recipes and server events, and `kubejs/client_scripts/` for client logic. See the [KubeJS notes](kubejs/README.txt).
- **Data and assets** — Follow the existing namespaces under `kubejs/data/` and `kubejs/assets/`. Standalone data packs and resource packs go in `config/paxi/datapacks/` and `config/paxi/resourcepacks/`, respectively.
- **Dragons and forms** — Read the [add-on guidelines](docs/【龙之生存】附属模组适配准则.md) and [custom model guide](docs/【龙之生存】自定义模型总结.md). Include sources and usage permissions for artwork.

### Submit a pull request

1. Fork the relevant repository and branch from the intended target branch. Keep each PR focused on one change.
2. Review the diff and exclude personal settings, saves, logs, and unrelated generated files.
3. Describe the goal, related issues, test environment, results, and anything left untested. Before-and-after screenshots help reviewers assess visual changes.
4. Link related PRs across repositories and explain version dependencies and update order.
