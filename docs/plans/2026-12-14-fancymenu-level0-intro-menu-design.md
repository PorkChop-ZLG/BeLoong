# 化龙（BeLoong）FancyMenu 0 级启动封面与主菜单按钮淡入设计文档（v2）

> **日期**：2026-12-14  
> **适用版本**：FancyMenu `3.9.14` / Minecraft `1.21.1` / NeoForge `21.1.x`  
> **状态**：已实施（全部配置已写入，待实机目检）  
> **核心原则**：**零 Java 代码修改**，完全基于 FancyMenu `3.9.14` 原生机制实现；不修改 `beloong_vanilla.txt`；不向 `user_variables.db` 写入持久变量。

---

## 1. 已定稿的需求目标

1. **0 级启动菜单**：游戏加载完成后，先进入位于正式开始菜单之前的 **0 级菜单**（`beloong_intro`）。
2. **极简视觉与底部提示**：
   - 使用当前动态封面（`bg_jiangnan_qinglong.afma`），无任何按钮、标题或版权文字；
   - 仅在画面底部居中放置一行淡雅的待机提示，**使用翻译键**，左右配对称长横线（如 `──────   点击任意位置开始   ──────`），效法常见游戏标题待机页风格。
3. **任意输入无缝进入主菜单**：
   - 支持 **鼠标任意键点击**（左/右/中键）+ **键盘任意键按下** 进入正式化龙主菜单（同时过滤 `Alt+Tab` 与 `Ctrl+Alt+C/R/D` 等组合/修饰键，防止切窗或调试误触发）；
   - 动态封面从当前帧无缝续播，不黑屏、不重置回第 1 帧。
4. **背景音乐从 0 级菜单即响起，并与化龙菜单无缝衔接**：
   - BGM（`music1~4.ogg`）在进入 0 级菜单时即开始播放；
   - 点击/按键进入正式化龙菜单后，**当前曲目从原进度无缝续播、不断音、不重头**；进入存档或切换原版菜单后自动停止。
5. **原版菜单模式自动跳过（含严格会话边界）**：
   - 切为原版菜单后，下次启动直接进原版菜单，跳过 0 级菜单；
   - 若本次启动以原版进入，当次运行中切回化龙也**不会中途补弹** 0 级菜单；下次在化龙状态下重启游戏时再恢复 0 级菜单。
6. **主菜单 UI 仅首次进入淡入**：
   - 从 0 级菜单转入正式主菜单时，LOGO、右侧主按钮组与底部图标栏执行柔和的错峰淡入（`first_time`）；
   - 后续从单人/多人/选项/模组返回主菜单时，按钮立刻呈现，不重复淡入。

---

## 2. 游戏启动到菜单完整流程图

```mermaid
flowchart TD
    Start["游戏启动 & 加载完成 (Drippy Loading Screen 结束)"]
    TryTitle["Minecraft 首次调用 setScreen(TitleScreen)"]
    HookOpen["MixinMinecraft HEAD 拦截 -> OnOpenScreenListener (screen_open)"]
    CheckOnce{"外层条件: screen == title_screen 且 once_per_session 未消耗?"}
    Consume["立即消耗 once_per_session (本次运行仅触发一次)"]
    CheckLayout{"内层条件: beloong 布局已启用? (is_layout_enabled)"}

    DirectVanilla["放行 -> 直接进入原版主菜单 (beloong_vanilla.txt)"]
    VanillaSwitch["玩家在当次运行中点 '切换化龙界面'"]
    VanillaReturn["进入/返回 TitleScreen -> 因 once_per_session 已消耗, 不补弹 0 级菜单"]

    CancelTitle["取消原 TitleScreen (info.cancel), 零闪屏直达 0 级菜单 (beloong_intro)"]
    Level0["0 级菜单展示:\n- bg_jiangnan_qinglong.afma 动态封面\n- BGM music1~4.ogg 立即起播 (写入音频缓存)\n- 底部淡雅提示: ────── 点击任意位置开始 ──────"]
    WaitInput{"监听任意输入:\n鼠标任意键 OR 键盘任意键 (过滤 Alt/Ctrl 组合键)"}
    OpenMain["执行 opengui = title_screen"]
    PassMain["再次触发 screen_open -> once_per_session 已消耗 -> 放行进入 TitleScreen"]

    MainMenu["正式化龙主菜单 (beloong.txt):\n- 同路径 .afma (restart=false) 无缝续播画面\n- 同 instance_identifier audio_v2 命中缓存无缝续播 BGM\n- LOGO -> 主按钮 -> 底部图标 首次错峰淡入 (约 1.05s)"]
    SubMenus["玩家进入单人 / 多人 / 选项 / 模组 并返回主菜单"]
    MainInstant["直接回到化龙主菜单 (无 0 级菜单, 按钮立现不重复淡入)"]
    ToggleVanilla["玩家点击 '切换原版界面' (持久化 beloong=false, beloong_vanilla=true)"]
    NextRestart["下次重启游戏 -> 新会话 once_per_session 重置"]

    Start --> TryTitle --> HookOpen --> CheckOnce
    CheckOnce -- "是 (首次进 TitleScreen)" --> Consume --> CheckLayout
    CheckOnce -- "否 (非首次或非 TitleScreen)" --> PassMain

    CheckLayout -- "否 (原版模式)" --> DirectVanilla
    DirectVanilla -. "可选操作" .-> VanillaSwitch --> VanillaReturn

    CheckLayout -- "是 (化龙模式)" --> CancelTitle --> Level0 --> WaitInput
    WaitInput -- "触发" --> OpenMain --> PassMain --> MainMenu

    MainMenu --> SubMenus --> MainInstant
    MainMenu -. "可选操作" .-> ToggleVanilla --> NextRestart
```

---

## 3. 源码级可行性依据（均已核验 `3.9.14` 实际 Jar 字节码）

| 能力 | `3.9.14` 源码 / Jar 依据 | 结论 |
|---|---|---|
| **0 级菜单零原版 UI** | `CustomGuiBaseScreen.class` | 不含任何原版控件，规避 `title_screen_copyright_button` 的 EULA 不可隐藏硬编码 |
| **零闪屏启动拦截** | `MixinMinecraft.class`（`HEAD` 注入） | `OnOpenScreenListener` 内切换屏幕时直接 `info.cancel()` 取消原 `TitleScreen` |
| **会话边界严格不补弹** | `RequirementContainer.java:112-121` + `OncePerSessionRequirement.class` | 支持双层嵌套 `if` + 短路求值，纯内存标记不污染 `user_variables.db` |
| **动态封面无缝续播** | `ImageMenuBackground.java:51-59` | 共用同一 `.afma` 路径且 `restart_animated_on_menu_load = false`，共享纹理实例 |
| **BGM 跨界面无缝续播** | `AudioElementBuilder.java:62-97` + `AudioElement.java:88-150`（已核验 `3.9.14` `CURRENT_AUDIO_CACHE`） | **原生支持无缝音频！** 只要 `beloong_intro.txt` 与 `beloong.txt` 中的 `audio_v2` 使用**完全相同的 `instance_identifier`** 与相同的 `music1~4.ogg` 列表，`onInitOrResizeScreenCompleted` 会判定新界面仍持有该音频元素与音源，**不调用 `stop()`**，直接无缝续播当前播放进度；进入存档或切原版菜单时因新界面不含该 ID 而自动停止 |
| **鼠标任意键 + 键盘任意键** | `OnMouseButtonClickedListener.class` + `OnKeyPressedListener.class` + `CurrentScreenIdentifierPlaceholder.class` (`{"placeholder":"screenid"}`) | 通过全局输入监听器判断 `{"placeholder":"screenid"} == beloong_intro` 触发 `opengui = title_screen`，且不干扰布局编辑器（编辑器 `screenid` 不是 `beloong_intro`） |
| **主菜单按钮首次淡入** | `AbstractElement.class` (`fade_in_v2` / `appearance_delay`) + `ButtonElement.java:334` | 自定义按钮、LOGO 图片、原版按钮（含 `376388` 语言与版权）均支持 `first_time` 淡入 |

---

## 4. 涉及文件与详细配置设计

### 4.1 文件变更清单

| 文件路径 | 变更类型 | 职责 |
|---|---|---|
| `kubejs/assets/kubejs/lang/zh_cn.json` | 修改（新增 1 行） | 添加中文翻译键 `ui.fancymenu.intro_continue` |
| `kubejs/assets/kubejs/lang/en_us.json` | 修改（新增 1 行） | 添加英文翻译键 `ui.fancymenu.intro_continue` |
| `config/fancymenu/custom_gui_screens.txt` | 修改 | 注册 0 级菜单 Custom GUI `beloong_intro` |
| `config/fancymenu/customization/beloong_intro.txt` | 新增 | 0 级菜单布局：动态封面 + 共享 ID 音频 + 底部长横线提示文字 |
| `config/fancymenu/listener_instances.txt` | 新增 | 3 个监听器：`screen_open`（启动拦截）、`mouse_button_clicked`（鼠标任意键）、`keyboard_key_pressed`（键盘任意键） |
| `config/fancymenu/customization/beloong.txt` | 修改 | 保持现有 `audio_v2`（同 ID 承接无缝音乐），仅为可见 UI 元素新增 `first_time` 淡入与微错峰参数 |
| `config/fancymenu/customization/beloong_vanilla.txt` | **不改动** | 保持原版菜单完整独立 |

---

### 4.2 翻译键设计（复用现有 `ui.fancymenu.*` 命名空间）

在整合包现存语言文件中追加：
- `kubejs/assets/kubejs/lang/zh_cn.json`：
  ```json
  "ui.fancymenu.intro_continue": "点击任意位置开始"
  ```
- `kubejs/assets/kubejs/lang/en_us.json`：
  ```json
  "ui.fancymenu.intro_continue": "Press Any Key or Click to Start"
  ```

---

### 4.3 0 级菜单定义（`config/fancymenu/custom_gui_screens.txt`）

```properties
type = custom_gui_screens

overridden_screens {
}

custom_gui {
  identifier = beloong_intro
  title = 
  allow_esc = false
  transparent_world_background = true
  transparent_world_background_overlay = false
  pause_game = false
  popup_mode = false
  popup_mode_background_overlay = false
}
```
> `allow_esc = false` 可避免 ESC 被 Minecraft 默认 `onClose()` 拦截走另一条路径；按下 ESC 会由键盘任意键监听器统一走 `opengui = title_screen` 进入正式主菜单。

---

### 4.4 0 级菜单布局（`config/fancymenu/customization/beloong_intro.txt`）

1. **动态封面背景（与 `beloong.txt` 严格一致）**：
   - `background_type = image`，`show_background = true`
   - `image_path = [source:local]/config/fancymenu/assets/bg_jiangnan_qinglong.afma`
   - `fallback_path = [source:local]/config/fancymenu/assets/bg_jiangnan_qinglong_fallback.png`
   - `restart_animated_on_menu_load = false`
   - `parallax = true`，`parallax_intensity_x = 0.014`，`parallax_intensity_y = 0.008`
2. **无缝衔接音频（与 `beloong.txt` 共享同一 `instance_identifier`）**：
   - 复制 `beloong.txt` 中现存的 `audio_v2` 元素，**必须保持相同的 `instance_identifier = d26e7987-feb4-4d8d-ba08-ed207ba240c5-1747646705590`**、相同的 `music1~4.ogg` 列表、`play_mode = shuffle`、`looping = true`、`sound_source = music`、`volume = 0.2`。
   - 同步放入 `music_controller`（`play_menu_music = true`，压制原版主菜单音乐以免重音）。
3. **底部淡雅长横线提示（`text_v2`）**：
   - 锚点：`bottom-centered`，位于画面底部居中（约 `y = -28`，宽度 `360` 左右，文本水平居中）；
   - 内容格式（中英文长度自适应，左右长横线永不撞字）：
     ```text
     {"placeholder":"local","values":{"key":"ui.fancymenu.intro_continue"}}
     ```
     搭配淡银灰长横线与柔白正文：
     ```text
     &7────────&r   &f{"placeholder":"local","values":{"key":"ui.fancymenu.intro_continue"}}&r   &7────────
     ```
   - 质感参数：开启轻微文字阴影（保证在浅色水面倒影或深色亭柱上都清晰可读）、`base_opacity = 0.82`、加轻微入场淡入（`fade_in_v2 = first_time`、`fade_in_speed = 2.0`），整体呈现温和淡雅的游戏待机页质感。

---

### 4.5 三个监听器设计（`config/fancymenu/listener_instances.txt`）

#### 监听器 1：启动拦截（`screen_open`）
```text
IF [外层]:
  ① is_text: ["mode":"equals","text":"$$screen_identifier","compare_with":"title_screen"]$
  ② once_per_session
THEN:
  IF [内层]:
    ③ is_layout_enabled: beloong
  THEN:
    opengui = beloong_intro
```

#### 监听器 2：鼠标任意键进入（`mouse_button_clicked`）
```text
IF:
  ① is_text: ["mode":"equals","text":"{"placeholder":"screenid"}","compare_with":"beloong_intro"]$
THEN:
  opengui = title_screen
```
- 覆盖左键、右键、中键及侧键；因为判断了 `screenid == beloong_intro`，在布局编辑器和其他任何界面中均不触发。

#### 监听器 3：键盘任意键进入（`keyboard_key_pressed`）
```text
IF:
  ① is_text: ["mode":"equals","text":"{"placeholder":"screenid"}","compare_with":"beloong_intro"]$
  ② is_text: ["mode":"equals","text":"$$key_modifiers","compare_with":"0"]$
  ③ if_not is_text: $$key_keycode 属于纯修饰键 (Left/Right Ctrl/Alt/Super: 341, 342, 343, 345, 346, 347)
THEN:
  opengui = title_screen
```
- 正常按任意字母、数字、空格、回车、方向键、ESC 等全部立即进入正式主菜单；
- 同时保护 `Alt+Tab` 切窗、`Win` 键以及 FancyMenu 调试快捷键 `Ctrl+Alt+C/R/D` 不会误退 0 级菜单。

---

### 4.6 正式主菜单 UI 首次淡入节奏（`config/fancymenu/customization/beloong.txt`）

仅修改可见 UI 元素的淡入属性（全部使用 `fade_in_v2 = first_time` + `appearance_delay = first_time`；公式 $T_{\text{fade}} \approx \frac{0.98}{0.4 \times \text{fade\_in\_speed}}$，总演出约 `1.05s`）：

| 梯队 | 元素 | `appearance_delay_seconds` | `fade_in_speed`（约耗时） |
|---|---|---:|---:|
| **第 1 梯队：LOGO** | `logo_hualong_jiangnan.png`、`logo_beloong_jiangnan.png` | `0.0` | `3.2`（`0.76s`） |
| **第 2 梯队：右侧主按钮** | 一条龙的冒险（`singleplayer`） | `0.08` | `3.5`（`0.70s`） |
| | 一群龙的冒险（`multiplayer`） | `0.14` | `3.5` |
| | 选项（`options`）+ 模组（`mods`） | `0.20` | `3.5` |
| | 意见反馈（`feedback`） | `0.26` | `3.5` |
| | 退出游戏（`quit`） | `0.32` | `3.5` |
| **第 3 梯队：底部与边角** | 底部 5 个图标（Discord / GitHub / 语言 `376388` / 爱发电 / QQ） | `0.34` | `3.5` |
| | 左上角「切换原版界面」+ 左下角版权 `title_screen_copyright_button` | `0.38` | `3.5` |

> `audio_v2`、`music_controller` 及所有 `is_hidden = true` 的隐藏元素保持原样不加淡入。

---

## 5. 潜在风险与兜底预案

| 风险点 | 说明 | 兜底措施 |
|---|---|---|
| **1. `Drippy` 加载层与 `screen_open` 启动时序冲突** | MC 启动构造阶段在 `Drippy` 覆盖层下就可能触发 `setScreen(TitleScreen)` | 实机验证方案 A；若与 `Drippy` 冲突，立刻降级为**预案 B**：移除 `screen_open` 监听器，改在 `beloong.txt` 放 `TickerElement`（`tick_mode = once_per_session`、`is_async = false`、`tick_delay = 0`）执行 `opengui = beloong_intro` |
| **2. 音频无缝续播在 OpenAL 首次异步加载中切换** | 若玩家在加载完毕 0.2 秒内极速狂点跳过 0 级菜单，音频可能仍在后台解码 | 源码 `AudioElement` 已带 `AUDIO_START_COOLDOWN_MS = 2000` 保护与同 ID 缓存，解码完成后自动在 `beloong.txt` 起播，不会出现双轨重音 |
| **3. 0 级菜单底部文字缩放清晰度** | 不同 GUI Scale（2× / 3× / 4×）下字号与长横线长度观感差异 | 实施后可在 `1080p` 与 `2K` 窗口下微调 `scale`（如 `1.0`~`1.15`）与横线个数 |
