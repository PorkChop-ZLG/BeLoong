# FancyMenu 整合包菜单制作与实战指南

> **适用版本**：FancyMenu `3.9.14` / Minecraft `1.21.1` / NeoForge `21.1.x`（配套 Drippy Loading Screen `3.1.0`）  
> **适用项目**：`化龙 (BeLoong)` 整合包（`d:\BeLoong\.minecraft\versions\BeLoong`）  
> **参考源码**：FancyMenu 1.21.1 官方仓库（`D:\Minecraft\开源模组参考文件\FancyMenu`）与实机调试经验总结

---

## 1. 核心架构与目录结构

FancyMenu 采用**三层模型**：
1. **菜单注册与白名单**：原版核心界面（如 `title_screen`、`pause_screen`）默认可定制；其余界面须写入 `config/fancymenu/customizablemenus.txt`（通过界面类全名注册，支持通配符/自定义界面）。
2. **布局文件（`.txt`）**：全部平铺放在 `config/fancymenu/customization/` 根目录下（**不会递归扫描子目录**），按 `layout-meta.identifier` 绑定目标界面。
3. **动态求值层**：通过「加载条件（Loading Requirements）」、「动作脚本（Action Scripts）」和「占位符（Placeholders）」实现双布局切换、随机背景、条件显示等交互。

### 关键目录速查

```text
config/fancymenu/
├── assets/                   # 本地图片、.afma 动态背景、.ogg 音频（引用前缀 [source:local]/config/fancymenu/assets/...）
├── customization/            # 所有布局 .txt（不扫描子目录）
│   ├── beloong.txt           # 化龙主菜单（动态封面，layout_index = 0）
│   ├── beloong_vanilla.txt   # 原版风格备用主菜单（与 beloong.txt 互斥切换）
│   ├── universal_layout.txt  # 通用布局（%universal_layout%，作用全部界面）
│   ├── loading_1~3.txt       # Drippy 加载界面随机布局（randommode = true）
│   └── ...                   # 多人/选存档/建世界等子界面布局
├── slideshows/               # 轮播图目录（内含 properties.txt + images/）
├── panoramas/                # 全景图目录
├── custom_locals/            # 自定义多语言（如 zh_cn.local）
├── ui_themes/                # 编辑器主题（⚠️ 9个内置主题启动时会被强制覆写）
├── customizablemenus.txt     # 允许定制的界面类白名单
├── custom_gui_screens.txt    # 自定义 GUI 界面注册表
├── options.txt               # FancyMenu 全局设置（如 modpack_mode、快捷键）
└── user_variables.db         # 运行时持久变量库（⚠️ 分发整合包时勿带个人脏数据）
```

> **资源路径前缀**：优先使用 `[source:local]/config/fancymenu/assets/xxx.png`（本地文件，热重载最方便）；也支持 `[source:location]namespace:path`（资源包）与 `[source:web]https://...`（网络资源，整合包不推荐）。

---

## 2. 布局文件语法与解析器铁律

FancyMenu 使用自研 `PropertiesParser` 解析 `.txt`，**不是标准 `.properties` 也不是 JSON**，手改文件务必牢记以下 5 条坑：

1. **没有注释语法**：严禁写 `#` 或 `//` 注释！任何注释行都会被当成异常键或破坏块结构。
2. **禁止值以 `{` 结尾**：只要某行末尾出现 `{`，解析器就判定新块开始，导致结构错位。
3. **布尔默认值陷阱（极易踩坑）**：
   - `menu_background` 块中若省略 `show_background`，解析器会**强制默认 `true`**（导致多余背景意外盖掉主背景）。不用的背景块必须显式写 `show_background = false`。
   - `appearance` 块中若省略 `stay_on_screen`，默认为 `false`；不希望元素随窗口缩小被推走时要明确设为 `true` 或 `false`。
4. **坐标哨兵值 `-2147483648`（`Integer.MIN_VALUE`）**：在 `vanilla_button` 块中，`x`/`y`/`width`/`height` 填此值表示「保持原版默认位置/尺寸」，不是报错。
5. **布局排序与互斥**：同一界面可挂载多个布局，按 `layout_index` 从小到大叠加渲染；`is_enabled = false` 的布局不会自动加载，除非被动作脚本激活。

---

## 3. 元素、原版控件与实测 UI 避坑（重点）

### 3.1 常用锚点（`anchor_point`）
- 屏幕基准：`top-left`、`top-centered`、`top-right`、`mid-left`、`mid-centered`、`mid-right`、`bottom-left`、`bottom-centered`、`bottom-right`
- 相对锚定：`element`（配合 `anchor_point_element = <目标元素 instance_identifier>`）
- 原版定位：`vanilla`（仅 `vanilla_button` 可用，跟随原版坐标）

### 3.2 原版控件 ID：优先语义化 ID，警惕数字 ID
| 类别 | 示例 ID | 稳定性说明 |
|---|---|---|
| **语义化 ID（推荐）** | `mc_titlescreen_singleplayer_button`、`mc_titlescreen_multiplayer_button`、`mc_titlescreen_options_button`、`mc_titlescreen_quit_button`、`forge_titlescreen_mods_button`、`title_screen_copyright_button`、`minecraft_branding_widget`、`minecraft_logo_widget`、`minecraft_splash_widget` | 跨分辨率与模组版本稳定 |
| **位置数字 ID（脆弱）** | `376388`（语言按钮）、`604388`（辅助功能）、`398346`（Realms） | 由原版坐标算出的哈希 ID，若界面布局变动可能偏移，调整后需进游戏验证 |

### 3.3 实机踩过的 4 个高频 UI 大坑

1. **版权按钮 `title_screen_copyright_button` 无法隐藏 & 锚点失效坑**
   - 受 Minecraft EULA 约束，FancyMenu 在源码中**硬编码**禁止隐藏版权按钮（`hidden = false`），且透明度下限锁定为 `0.4`。
   - **连带坑**：如果你把左下角的 `minecraft_branding_widget`（版本/NeoForge/模组数四行字）设为了 `is_hidden = true`，**千万不要**再让 `title_screen_copyright_button` 用 `anchor_point = element` 锚定到它，否则位置会错乱或飞出屏幕；应改为直接锚定屏幕角落（如 `anchor_point = bottom-left`）。
2. **语言按钮 `376388` 双图标重叠坑**
   - MC 1.21.1 的原版语言按钮是 `SpriteIconButton`，即使你替换了 `backgroundnormal` / `backgroundhovered` 自定义底图，原版渲染器**仍会在正中央叠加绘制原版地球图标**！
   - **正确做法**：给 `376388` 准备的自定义 PNG（如 `icon_language_jiangnan_normal.png`）**必须是无图案的纯底框**，不要自己再画一个地球上去。
3. **2K / 高分屏 LOGO 发糊坑**
   - 切忌拿低分辨率 LOGO 图在 `.txt` 里硬拉大 `width`/`height`，否则缩放到 2K 屏会严重发糊。
   - **正确做法**：导出宽度 `≥ 1000px` 的高清 PNG（推荐 2× 超采样抗锯齿），并确保 `.txt` 中的 `width : height` **严格等于原图像素宽高比**（1:1 锁定比例，不强行拉伸）。
4. **隐藏原版多余信息（主菜单四行字）**
   - 想去掉主菜单左下角版本/Mod 计数文字，直接将 `vanilla_button` 中 `instance_identifier = minecraft_branding_widget` 的 `is_hidden` 设为 `true` 即可。

---

## 4. 动态封面实战：`.afma` 无依赖动画方案（推荐）

### 4.1 各种动态背景方案对比
| `background_type` | 是否需要额外模组 | 实测评价 |
|---|---|---|
| **`image` + `.afma` 文件** | **零依赖（FancyMenu 3.9+ 原生内置）** | **最推荐！** 无黑屏/缺解码器风险，支持视差（`parallax`）与静态兜底图（`fallback_path`） |
| `image` + `.gif` / `.apng` | 零依赖 | 体积大、色彩压缩差（GIF 仅 256 色）或帧率吃内存 |
| `slideshow` | 零依赖 | 多张静态图淡入淡出，适合低成本轮播 |
| `glsl` | 零依赖 | 适合程序化特效，不支持复杂 3D 角色动画 |
| `video` / `video_rinku` / `browser` | 需安装 `WATERMeDIA` / `Rinku` / `MCEF` | **BeLoong 未安装这些依赖**，直接使用无效且大幅增加分发体积与崩溃面 |

### 4.2 `.afma` 布局配置范例（`beloong.txt`）
```properties
menu_background {
  instance_identifier = 6cfd0d88-2043-43d2-9558-10718278e7e1-1751802593201
  background_type = image
  show_background = true
  image_path = [source:local]/config/fancymenu/assets/bg_jiangnan_qinglong.afma
  fallback_path = [source:local]/config/fancymenu/assets/bg_jiangnan_qinglong_fallback.png
  slide = false
  repeat_texture = false
  parallax = true
  parallax_intensity_x = 0.014
  parallax_intensity_y = 0.008
  invert_parallax = false
  restart_animated_on_menu_load = false
}
```
> 建议开启轻微 `parallax`（`0.014 / 0.008`），鼠标微动时画面更有层次感，同时不致穿帮露边；`restart_animated_on_menu_load = false` 可避免切子菜单返回时画面跳回第 1 帧。

### 4.3 命令行将 PNG 序列压制成 `.afma`（直接调用模组内置工具）
无需打开游戏或第三方工具，FancyMenu 3.9.14 的 `.jar` 自带独立编码器与校验器：
- **编码类**：`de.keksuccino.fancymenu.util.resource.resources.texture.afma.creator.AfmaEncodeStandaloneTool`
- **校验类**：`de.keksuccino.fancymenu.util.resource.resources.texture.afma.creator.AfmaInspectStandaloneTool`

**推荐规格**：
- 分辨率：`1600×900`（16:9，兼顾 1080p/2K 清晰度与显存/包体大小）
- 帧率与时长：96 帧、`--frame-time 42`（约 24 fps，4 秒无缝首尾循环）
- 压缩预设：`--preset balanced`（96 帧体积约 70–85 MB，加载快、画质几乎无损）
- 静态兜底图：额外导出一张 `1920×1080` 首帧 PNG 填进 `fallback_path`

**命令行执行示例**（Windows PowerShell，本机现成脚本位于 `D:\Blender\qinglong_cover_workspace\scripts\encode_afma.ps1`）：
```powershell
# 1. 编码（classpath 包含 FancyMenu jar + .minecraft/libraries 下的 gson、commons-io、commons-compress、lwjgl 与 lwjgl-stb）
java -Xmx4G -cp "<fancymenu.jar>;<deps...>" `
  de.keksuccino.fancymenu.util.resource.resources.texture.afma.creator.AfmaEncodeStandaloneTool `
  --main "<png帧目录>" `
  --output "config/fancymenu/assets/bg_cover.afma" `
  --preset balanced `
  --frame-time 42 `
  --temp-dir "<临时目录>"

# 2. 校验（⚠️ 注意必须带 --file 参数，不可用位置参数或 --input）
java -cp "<fancymenu.jar>;<deps...>" `
  de.keksuccino.fancymenu.util.resource.resources.texture.afma.creator.AfmaInspectStandaloneTool `
  --file "config/fancymenu/assets/bg_cover.afma"
```

---

## 5. 动作脚本、占位符与条件系统精要

### 5.1 动作脚本（Action Scripts）写法与常见坑
按钮点击事件写在 `appearance` 块内，由 `action_script_meta` + 若干 `action_executable_block` 组成。

**高频动作 ID 速查（⚠️ 必须填真实 ID，切勿误填语言文件中的显示名）**：
| 用途 | 真实动作 ID | 典型参数值 |
|---|---|---|
| 开关/切换某布局 | `toggle_layout` | 布局文件名（不含 `.txt`，如 `beloong_vanilla`） |
| 启用/禁用某布局 | `enable_layout` / `disable_layout` | 布局文件名（不含 `.txt`） |
| 打开网页链接 | `openlink` | `https://...` |
| 打开自定义 GUI | `opencustomgui` | 自定义界面 identifier |
| 模拟点击某按钮 | `mimicbutton` | `screen_id:button_id` |
| 设置持久化变量 | `set_variable` | `变量名:值` |
| 发送聊天/指令 | `sendmessage` | 文本或 `/command` |
| 重载菜单 | `reloadmenu` | （留空） |

### 5.2 双布局互斥切换范例（化龙菜单 ↔ 原版菜单）
BeLoong 通过「加载条件 + 按钮动作」实现无冲突切换：
- `beloong.txt` 的 `layout-meta` 设 `is_enabled = true`，并加一条 `if_not` 条件：`fancymenu_visibility_requirement_is_layout_enabled` = `beloong_vanilla`。
- `beloong_vanilla.txt` 的 `layout-meta` 设 `is_enabled = false`，并加一条 `if_not` 条件：`fancymenu_visibility_requirement_is_layout_enabled` = `beloong`。
- 两个界面各放一个切换按钮，同时执行 `disable_layout`（关自己）+ `enable_layout`（开对方），即可点击一键切换并持久化记住选择。

> **注意**：`is_layout_enabled` 与部分条件采用 **50ms 异步轮询**，布局刚切换后可能有一帧延迟；切勿同时让两个互斥布局的 `is_enabled` 都是 `true`。

### 5.3 常用占位符与 `$$变量` 坑
- **内置常用占位符**：`{"placeholder":"mcversion"}`、`{"placeholder":"loadedmods"}`、`{"placeholder":"playername"}`、`{"placeholder":"realtimehour"}`、`{"placeholder":"local","values":{"key":"menu.singleplayer"}}`、`{"placeholder":"getvariable","values":{"name":"my_var"}}`。
- **老式 `$$变量名` 简写坑**：只支持纯字母数字下划线，**不支持大括号和嵌套**；复杂场景一律用 JSON 格式的 `{"placeholder":"getvariable",...}`。

---

## 6. 实机编辑、快捷键与热重载边界

| 快捷键 | 功能 | 注意事项 |
|---|---|---|
| `Ctrl + Alt + C` | 开关顶栏「自定义菜单」工具条 | 若 `options.txt` 中 `modpack_mode = true`，需先关掉或通过热键呼出 |
| `Ctrl + Alt + R` | **热重载所有 FancyMenu 布局与贴图** | **唯一能重载 `.txt` 布局的方式** |
| `Ctrl + Alt + D` | 调试覆层（查看当前界面 `identifier` 与控件 ID） | 找原版按钮真实 ID 最快的方法 |
| `Ctrl + Alt + L` | 导出/查看当前布局日志 | 排查条件不生效时用 |
| `F3 + T` | 原版资源包重载 | **⚠️ 不会重载 `config/fancymenu/customization/*.txt`！** 改完布局请按 `Ctrl + Alt + R` |

---

## 7. 化龙整合包现状与发布打包清单

### 7.1 当前主菜单布局状态
- **`beloong.txt`**（默认启用）：使用 `bg_jiangnan_qinglong.afma` 动态封面 + `bg_jiangnan_qinglong_fallback.png` 静态兜底；右侧为高清化龙 LOGO（`logo_hualong_jiangnan.png`、`logo_beloong_jiangnan.png`）与 6 个主功能按钮；底部居中为 5 个社区/语言图标；左上角「切换原版界面」；左下角仅保留版权信息（隐藏 `minecraft_branding_widget`）。
- **`beloong_vanilla.txt`**（默认禁用）：原版主菜单布局，作为备用切换目标，改动定制界面时保持它原封不动即可。

### 7.2 整合包分发清单（打包前检查）
- **必须包含**：
  - `config/fancymenu/customization/*.txt`
  - `config/fancymenu/assets/`（剔除已废弃的旧大图/旧音频，避免包体膨胀）
  - `config/fancymenu/customizablemenus.txt`、`custom_gui_screens.txt`、`options.txt`
  - `config/fancymenu/slideshows/`、`panoramas/`、`custom_locals/`（按实际使用情况）
- **切勿包含 / 注意事项**：
  - **不要塞入** `user_variables.db` 中的个人调试变量，也**不要把任何 Blender 工程、脚本、渲染临时帧放进整合包目录**（统一放在 `D:\Blender\`）。
  - **不要直接修改** `config/fancymenu/ui_themes/` 里的 9 个内置主题 JSON（`dark.json`、`light.json` 等），每次启动游戏都会被模组覆盖还原；如需自定义编辑器主题请新建其他文件名。
  - 发布前可将 `options.txt` 中 `modpack_mode = true` 打开，防止普通玩家误触顶栏编辑器按钮。
