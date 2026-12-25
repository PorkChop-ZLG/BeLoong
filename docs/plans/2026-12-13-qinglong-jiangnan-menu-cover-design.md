# 『化龍 / BeLoong』青龙 · 江南水乡动态主菜单设计文档

> **文档状态**：方案设计稿（待评审确认，暂未执行任何文件或工程修改）  
> **目标范围**：仅重做整合包主菜单 [beloong.txt](file:///d:/BeLoong/.minecraft/versions/BeLoong/config/fancymenu/customization/beloong.txt) 及其配套动态封面与国风 UI/LOGO 资源；原版布局 [beloong_vanilla.txt](file:///d:/BeLoong/.minecraft/versions/BeLoong/config/fancymenu/customization/beloong_vanilla.txt) 保持原样不动。

---

## 1. 总体定位与核心原则

| 维度 | 最终选定方案 |
|---|---|
| **主角模型** | [青龙原模](file:///D:/Minecraft/Models/YSM/青龙原模)（完整 YSM 原模，替换整合包内精简版） |
| **模型调整** | **仅去除龙翼**（贴合中国龙设定）；完整保留龙角、龙尾、金色悬浮头冠光环、发卡、全部服装与发光细节 |
| **角色动画** | 优雅江南坐姿 + 叠加原模 `idle` 与 `parallel8` 常驻环境动态（眨眼、眉眼微动、头冠旋转、宝石悬浮、龙尾摆动、发丝微风） |
| **场景路线** | **路线 1：MC 体素方块风江南水乡**（借力开源 MC 中式建筑模板导入 Blender，叠加电影级水面、晨光体积光束与景深） |
| **主题意境** | **方案 B：《临水竹亭 · 泛舟品茗》**（温润晴朗的江南水乡晨光/柔和午后，明快通透、仙气雅致） |
| **菜单 UI** | 全新「**青墨宣纸 × 青玉鎏金**」国风视觉体系，同步重绘按钮、底部图标与「化龙 / BeLoong」LOGO，**100% 保留原有功能** |
| **动态落地** | Blender 4.5 渲染无缝循环序列帧 → 打包为 **FancyMenu 3.9.14 原生 `.afma`**（零新增模组依赖）+ 轻微视差 |

---

## 2. 主角模型与动画设计（青龙原模）

### 2.1 资产源与骨骼显隐规则
使用 [青龙原模](file:///D:/Minecraft/Models/YSM/青龙原模) 中的完整资产：
- **模型**：[qinglong.json](file:///D:/Minecraft/Models/YSM/青龙原模/models/qinglong.json)（264 根骨骼，含整合包缺失的 `jh1`、`jh2`、`yinwen`、`ysmGlowwb`、`ysmGlowwb2` 等完整饰件）
- **贴图**：[qinglong.png](file:///D:/Minecraft/Models/YSM/青龙原模/textures/qinglong.png)（512×512 单张完整原图，53,494 非透明像素，无需多图拼合）
- **动画**：[main.animation.json](file:///D:/Minecraft/Models/YSM/青龙原模/animations/main.animation.json)（含 `idle` 与 `parallel0~8` 并行控制器）

依据原模 `ysm.json` 与 `parallel3` 显隐控制逻辑，导入 Blender 时按如下规则过滤骨骼：

| 类别 | 对应骨骼 / 子树 | 处理方式 | 原因 |
|---|---|---|---|
| **龙翼** | `CB` 及其全部 16 个子骨骼（`zcb`、`ycb`、`CB1`、`CB2`、`ZCB_A2~A5`、`ZCB_B2~B5`、`ysmGlowwb16~19`） | **剔除** | 中国龙设定，去除翅膀使剪影更贴合江南国风 |
| **卸甲切换件** | `YXZ1`、`YXZ2`、`ZXZ1`、`ZXZ2`、`YSSD1`、`ZSSD1`（`v.ty = 1` 触发） | **剔除** | 防止与正常鞋袜/裙摆（`XZ`、`QZ0`）重叠穿模 |
| **中国龙特征与全套服饰** | `J`（龙角）、`WB` 及 `WB1~WB8`（长龙尾）、`ysmGlowBS0` / `BS2` / `GH1~3`（头冠与三层金环）、`FJ`（发卡）、`QZ0` / `XZ`（服饰鞋履）、`jh1`/`jh2`/`yinwen` 等 | **全部保留** | 保持角色最高完整度与青龙辨识度 |

### 2.2 材质与渲染表现
- **主体材质（`Qinglong_Body_Mat`）**：`Closest` 像素采样保留 MC 清晰棱角与祥云暗纹；粗糙度约 `0.72`，低镜面反射避免塑料感；支持 Alpha 精确裁切。
- **自发光材质（`Qinglong_Glow_Mat`）**：应用于留存的 `ysmGlow*` 骨骼（眼部高光、悬浮宝石、光环发光点等），在晨光环境下给予克制的微发光强度（`1.2~1.6`），既灵动又不刺眼。

### 2.3 专属江南摆姿与动态叠加
原模 `idle` 对躯干与四肢保持静置，动态集中在 `parallel8`（5.5 秒周期）与尾巴/发丝波动上，非常适合「**静态精致摆姿 + 局部微动态循环**」分层叠加：

- **基础摆姿（临水美人靠斜坐）**：
  - 坐于水榭临水一侧的木质「美人靠」长凳上，身体朝右前方微侧约 `18°`（自然朝向水面与右侧菜单）；
  - 头部微微偏转面向镜头（偏航约 `-10°`、微仰 `2°`），保持温婉淡雅的凝望感；
  - **左臂**轻倚在美人靠扶手/栏杆上，**右臂**自然轻搭于膝侧（可选：右手轻执一柄像素风青竹纸扇或素瓷茶杯，强化“泛舟品茗”氛围）；
  - 双腿优雅斜坐微并拢（或小腿轻交叠），长裙前摆 `QZ0` 随坐姿自然前倾铺开避免穿模；
  - 8 节长龙尾 `WB1~WB8` 从身侧沿美人靠空隙自然垂探向水面方向。
- **循环动态层（统一对齐无缝循环周期，推荐 `4.0s` 或 `5.5s`，24fps）**：
  1. **眨眼与眉眼微动**：移植原模 `parallel8` 的 `zyb`/`yyb`（眼睑）、`zym`/`yym`（睫毛）、`zmm`/`ymm`（眉毛）Catmull-Rom 曲线（含自然单眨与轻盈双连眨）；
  2. **头冠光环与悬浮宝石**：`GH1`/`GH2`/`GH3` 缓慢匀速旋转（循环结束恰好转满整数圈实现零跳变无缝衔接），`BS2` 轻柔上下悬浮；
  3. **龙尾波浪摆动**：`WB1~WB8` 相位递进正弦波，尾尖随微风轻柔摇曳；
  4. **发丝与微呼吸**：`qianfa`/`cefa`/`fs1~14`/`SF1~2` 轻微风吹摆动，`UpBody` 叠加工整的 1~2° 呼吸起伏。

---

## 3. MC 体素风江南水乡场景设计（《临水竹亭 · 泛舟品茗》）

### 3.1 开源模板借力策略（不从零硬撸）
为确保建筑比例正宗、细节丰富且与青龙体素画风 100% 统一，采用以下开源借力管线：

```mermaid
flowchart LR
    A["开源 MC 江南/中式建筑模板<br/>(GitHub 数据包 .nbt / 开源 .litematic/.schematic)"] --> B["体素导出工具<br/>(jMc2Obj / Mineways / Python NBT 解析)"]
    C["MC 1.21.1 原版材质包<br/>(青瓦/深色橡木/白混凝土/荷叶/竹子)"] --> B
    B --> D["Blender 4.5 场景组装<br/>(水榭主体 + 远景石桥民居 + 小舟)"]
    E["Poly Haven CC0 资源<br/>(清晨柔和天空 HDRI)"] --> D
    D --> F["Blender 电影级精修<br/>(动态水面波纹 + 体积晨光光束 + 浅景深)"]
```

- **首选开源建筑来源**（动手阶段先搜索下载并确认许可）：
  1. **GitHub 开源中式结构数据包**（如 `MoreChineseStructures` 或同类开源 MC 江南亭台/徽派白墙黛瓦 `.nbt` 结构文件），可直接用脚本解析方块数据并按 MC 原版贴图精准构建体素网格；
  2. **开源 MC 江南水乡地图/投影**（如 PlanetMinecraft / GitHub 免费开源 `.schematic`/`.litematic` 水榭凉亭、石拱桥、乌篷小舟），配合 GitHub 开源工具 **jMc2Obj** 或 **Mineways** 导出带 UV 的 `.obj` 进 Blender；
  3. **轻度定制拼接**：在导入的开源水榭/石桥/白墙黛瓦模块基础上，只由脚本微调「临水美人靠」高度以精准匹配青龙坐姿，并补充少量荷叶、竹丛、垂柳与一叶泊岸小舟。

### 3.2 空间构图与三层景深（16:9，1920×1080）

画面遵循 **左主右留白（三分法构图）**，确保主角抢眼、右侧菜单区通透不杂乱：

- **前景主体区（画面左侧 5% ~ 48%）**：
  - 临水木质竹亭/水榭一角：深色橡木/云杉木廊柱、中式花格木窗、青砖翘角屋檐（檐下挂一盏暖光像素六角宫灯）、临水低矮木质「美人靠」栏杆；
  - 画面左上角垂落几缕随微风轻晃的嫩绿体素垂柳枝条，形成天然画框前景；
  - **青龙坐于画面水平约 `32%` 处**（全身至膝下/全脚完整入画，头顶金色光环上方留足呼吸空间）。
- **中景水面区（画面中右 45% ~ 85%）**：
  - 清澈开阔的碧绿湖面，Blender 程序化波纹带无缝循环动画，倒映水榭柱影、天光与轻舟；
  - 近岸漂浮数片 MC 风格荷叶与点缀粉白荷花，亭旁石阶边系泊一叶微晃的木质乌篷小舟（呼应“泛舟”）；
  - 亭内小几或栏杆旁可置一只小巧像素茶壶/青瓷茶盏，升起极淡的袅袅热气（呼应“品茗”）。
- **远景留白区（画面右侧 58% ~ 100%）**：
  - 隔水相望的江南石拱小桥、错落的粉墙黛瓦水乡民居、竹林与淡青水墨远山；
  - 使用摄像机浅景深（`f/3.2` 左右，焦点锁在青龙眼部）叠加清晨淡淡水雾，将右侧远景柔化为干净的青白/暖金渐层虚化背景，**完美衬托右侧化龙 LOGO 与功能按钮**。

### 3.3 灯光与氛围色彩
- **时段**：江南晴朗清晨（约上午 7:30 ~ 8:30 的低角度柔光）。
- **主光**：左后上方斜射的暖金日光（`#FFE8C2`），穿过竹林与亭檐形成柔和的丁达尔体积光束（God Rays），在青龙发丝边缘与亭柱上勾出金色轮廓光。
- **环境补光**：Poly Haven 清晨天空 HDRI + 湖面向上漫反射的淡青碧光（`#B8E8E2`），让阴影通透不死黑。
- **色彩呼应**：场景整体以 **青瓦黛墨 + 湖水碧青 + 暖金晨光 + 素白粉墙** 为主，与青龙的 **青白裙装 + 蓝青长发 + 金色头冠** 形成浑然一体的高级配色。

---

## 4. 菜单 UI 与化龙 LOGO 重设计

### 4.1 视觉规范（国风「青墨宣纸 × 青玉鎏金」）
原菜单贴图（`button_0/1.png`）与旧版厚重紫边鎏金 LOGO 偏向暗黑星空风（适配旧背景 `bg1.png`），在明快通透的江南晨光水乡下会显得沉重突兀。新 UI 整体改为轻量雅致的国风玉牌/画卷质感：

| 设计元素 | 视觉规格与配色 |
|---|---|
| **常规按钮底色** | 半透明深青墨玉底 `#0F242B`（Alpha `68%`），内嵌极细淡青金边框 `#C8B478`（Alpha `55%`）+ 四角简约回字云纹装饰 |
| **悬停按钮状态** | 底色提亮为温润青玉 `#1B4249`（Alpha `82%`），边框转为亮鎏金 `#F2D68A`，左右两端出现微弱青玉流光渐变 |
| **主操作按钮强调** | 「一条龙的冒险（单人游戏）」使用微加高玉牌样式 + 左侧小菱形青金纹饰，形成清晰的第一视觉落点 |
| **字体颜色** | 常规：**月白** `#F4F7F2`（带轻投影保证在亮水面上的可读性）；悬停：**暖金白** `#FFF5D1` |
| **小图标按钮** | 22×22 圆角青墨玉牌底 + 统一重绘的极简青白线性图标（Discord / GitHub / 语言 / 爱发电 / QQ），悬停时图标转亮鎏金 |

### 4.2 化龙 LOGO 重设计（保留品牌识别，适配江南国风）
参考现有 [logo-hualong.png](file:///d:/BeLoong/.minecraft/versions/BeLoong/config/fancymenu/assets/logo-hualong.png) 与 [logo-beloong.png](file:///d:/BeLoong/.minecraft/versions/BeLoong/config/fancymenu/assets/logo-beloong.png) 的字形气质与祥云暗纹，进行国风轻量化重绘：
- **主标 `logo_hualong_jiangnan.png`**：
  - 保留「化龙」飘逸俊朗的国风书法字骨与字内祥云暗纹；
  - 配色由厚重深紫粗描边改为 **象牙白 → 温润鎏金（顶部微透青玉光）** 渐变，外描极细深青墨轮廓线 + 柔和晨曦投影；
  - 右下角点缀一枚小巧 **朱砂红篆书方印**（如「青龙」或「化龙」），画龙点睛。
- **副标 `logo_beloong_jiangnan.png`**：
  - 优雅国风衬线体 `BeLoong`，淡鎏金质感，两侧配纤细中式青玉云纹饰线，紧随主标下方。

### 4.3 主菜单界面布局规划（线框图）

```text
+------------------------------------------------------------------------------+
| [切换原版界面]                                                               |
| (top-left, 轻量青墨小玉牌)                            [  化  龙  ] (朱红小印)|
|                                                      ─── BeLoong ───         |
|          ╭─────────────────╮                         (top-right, 留白远山区) |
|          │  垂柳 / 亭檐宫灯 │                                                |
|          │                 │                                                 |
|          │   [ 青龙主角 ]   │                        ┌──────────────────┐    |
|          │  临水美人靠斜坐  │                        │ ◆ 一条龙的冒险   │    |
|          │  长尾垂向湖面    │                        ├──────────────────┤    |
|          │                 │                        │   一群龙的冒险   │    |
|          ╰─────────────────╯                        ├────────┬─────────┤    |
|              荷叶 · 小舟 · 湖面倒影                  │  选项  │  模组   │    |
|                                                     ├────────┴─────────┤    |
|                                                     │     意见反馈     │    |
|                                                     ├──────────────────┤    |
|                                                     │     退出游戏     │    |
|                                                     └──────────────────┘    |
|                                                      (mid-right, 右侧纵列)   |
| [MC/NeoForge 版本信息]   [DC][GH][语言][爱发电][QQ]        [Copyright Mojang]|
| (bottom-left)               (bottom-centered)                (bottom-right)  |
+------------------------------------------------------------------------------+
```

### 4.4 全功能完整保留对照表（核对原 `beloong.txt`）

新布局 100% 保留原有全部功能、动作与本地化占位符，无一遗漏：

| 控件类别 | 标识 / 对应原控件 | 显示文案（多语言键） | 功能 / 动作 | 锚点与排版调整 |
|---|---|---|---|---|
| **LOGO 主标** | `image` | — | 展示新版国风「化龙」LOGO | `top-right`，配合右侧主菜单列居中对齐 |
| **LOGO 副标** | `image` | — | 展示新版国风 `BeLoong` 副标 | `top-right`，紧接主标下方 |
| **单人游戏** | `mc_titlescreen_singleplayer_button` | `ui.fancymenu.singleplayer` | 原版单人世界选择 | `mid-right`，主按钮样式（156×24） |
| **多人游戏** | `mc_titlescreen_multiplayer_button` | `ui.fancymenu.multiplayer` | 原版多人联机列表 | `mid-right`（156×22） |
| **选项** | `mc_titlescreen_options_button` | `ui.fancymenu.options` | 原版游戏设置 | `mid-right` 左半（75×22） |
| **模组** | `forge_titlescreen_mods_button` | `ui.fancymenu.mods` | 原版/NeoForge 模组列表 | `mid-right` 右半（75×22） |
| **意见反馈** | `custom_button` | `ui.fancymenu.feedback` | `action_type:generalfeedback_open_feedback = default` | `mid-right`（156×22） |
| **退出游戏** | `mc_titlescreen_quit_button` | `ui.fancymenu.quit` | 原版退出游戏 | `mid-right`（156×20） |
| **Discord** | `custom_button` | tooltip: `ui.fancymenu.tooltip.discord` | `openlink`: `https://discord.com/invite/5hE7zjJT7q` | `bottom-centered` 22×22 |
| **GitHub** | `custom_button` | tooltip: `ui.fancymenu.tooltip.github` | `openlink`: `https://github.com/PorkChop-ZLG/BeLoong` | `bottom-centered` 22×22 |
| **语言切换** | `376388`（原版语言按钮） | tooltip: `ui.fancymenu.tooltip.language` | 原版语言选择界面 | `bottom-centered` 22×22 |
| **爱发电** | `custom_button` | tooltip: `ui.fancymenu.tooltip.afdian` | `openlink`: `https://ifdian.net/a/beloong` | `bottom-centered` 22×22 |
| **QQ 频道** | `custom_button` | tooltip: `ui.fancymenu.tooltip.qq` | `openlink`: `https://pd.qq.com/g/beloong888` | `bottom-centered` 22×22 |
| **切换原版界面** | `custom_button` | `ui.fancymenu.to_vanilla` | `enable_layout:beloong_vanilla` → `disable_layout:beloong` → `update_screen` | `top-left` (`x=10, y=10`)，修复原 `y=-38` 坐标异常 |
| **BGM 播放器** | `audio_v2` + `music_controller` | — | 保留 `music1~4.ogg`（`shuffle`、`looping=true`、`volume=0.2`） | 不可见逻辑元素，保留原参数 |
| **原版信息控件** | `minecraft_branding_widget`、`title_screen_copyright_button` | 原版自动 | 底部左右角落清晰展示 | 左下 / 右下角，避免压挡图标栏 |
| **原版隐藏控件** | `minecraft_logo_widget`、`minecraft_splash_widget`、`mc_titlescreen_realms_button`、`minecraft_realms_notification_icons_widget`、`604388` | — | `is_hidden = true` | 与原配置一致 |
| **布局互斥条件** | `layout-meta` | — | `is_layout_enabled (if_not) = beloong_vanilla` | 完整保留，确保与原版菜单无缝互切 |

---

## 5. 动态渲染与 FancyMenu 落地技术管线

### 5.1 Blender 渲染与无缝循环策略
- **渲染引擎**：Blender 4.5.9 LTS + **EEVEE Next**（或 Cycles OptiX 搭配 RTX 4060 降噪，实测定调阶段对比两者在体积晨光与水面反射上的表现择优）。
- **循环周期与帧率**：
  - 帧率：`24 fps`
  - 周期：`5.5 秒`（132 帧，精准匹配原模 `parallel8` 眨眼与光环周期）或规整为 `4.0 秒`（96 帧，更省包体）；
  - **严格首尾无缝循环**：尾巴正弦波、发丝微风、头顶金环旋转角度、水面波纹相位、小舟轻晃、垂柳摇曳全部锁定为周期的整数倍，确保第 1 帧与尾帧后一帧完全衔接无跳帧。
- **分辨率与包体平衡**：
  - 渲染分辨率：`1920×1080`（如编码后 `.afma` 体积偏大，可平滑降至 `1600×900` 或微调压缩预设 `balanced`，目标控制单个动态背景在 **15 ~ 30 MB** 之间，兼顾高清画质与整合包体积）。

### 5.2 FancyMenu 接入方式（零新增依赖）
- **主动态背景**：将 Blender 输出的 PNG 序列帧编码为 FancyMenu 原生 **`.afma`** 文件（`config/fancymenu/assets/bg_jiangnan_qinglong.afma`），配合静态首帧回退图（`bg_jiangnan_qinglong_fallback.png`）。
- **视差与氛围微调**：
  - `menu_background`（`background_type = image`）启用轻微鼠标视差（`parallax = true`，`parallax_intensity_x = 0.015`，`parallax_intensity_y = 0.01`），赋予 2.5D 沉浸景深；
  - 可按实机观感决定是否开启轻量 `decoration_overlay`（如极稀疏暖色光尘/萤火微粒，不喧宾夺主）。

### 5.3 预计产出文件清单
- **Blender 工作目录（`D:\BeLoong\blender_cover\`）**：
  - `qinglong_jiangnan_scene.blend`（最终可交互工程文件，随时可通过 Blender MCP 实时查看/微调）
  - `frames/`（渲染输出的循环 PNG 序列帧）
- **整合包目录（`d:\BeLoong\.minecraft\versions\BeLoong\config\fancymenu\`）**：
  - `assets/bg_jiangnan_qinglong.afma`（动态背景）与 `assets/bg_jiangnan_qinglong_fallback.png`（静态兜底图）
  - `assets/logo_hualong_jiangnan.png`、`assets/logo_beloong_jiangnan.png`（新版国风 LOGO）
  - `assets/btn_jiangnan_normal.png`、`assets/btn_jiangnan_hover.png`、`assets/btn_jiangnan_primary_normal.png`、`assets/btn_jiangnan_primary_hover.png`（国风按钮贴图）
  - `assets/icon_{discord,github,language,afdian,qq}_{normal,hover}.png`（统一风格底部小图标）
  - `customization/beloong.txt`（更新后的主菜单布局；`beloong_vanilla.txt` **不修改**）

---

## 6. 分阶段实施路线与审核节点

每一阶段完成后均向你展示可视化结果，确认满意后再推进下一步：

1. **阶段 1：青龙原模导入 + 去翼 + 坐姿与 `idle` 动画验收**
   - 切换为 `D:\Minecraft\Models\YSM\青龙原模`，剔除 `CB` 龙翼与 `v.ty` 重叠骨骼；
   - 摆好「临水美人靠斜坐」基础姿态并叠加 `idle` + `parallel8` 动态；
   - 在 Blender 中实时预览，确认姿态、表情、龙尾与光环效果。
2. **阶段 2：开源 MC 江南水乡场景组装 + 灯光定调**
   - 检索并导入开源 MC 江南水榭/石桥/粉墙黛瓦体素建筑模板；
   - 搭建循环波纹荷塘水面、小舟、垂柳、Poly Haven 清晨 HDRI 与体积晨光；
   - 输出 1080p 静态定妆渲染图，并在 Blender 中供你调整镜头、构图与色调。
3. **阶段 3：国风 UI 贴图与「化龙 / BeLoong」LOGO 制作**
   - 设计并生成青墨鎏金按钮、底部 5 枚国风图标与新版「化龙 / BeLoong」LOGO；
   - 合成「背景 + UI」整屏效果图给你审核可读性与排版比例。
4. **阶段 4：批量出帧 → `.afma` 编码 → 接入 FancyMenu 实机验收**
   - 批量渲染完整无缝循环序列帧并编码为 `.afma`（校验体积与循环流畅度）；
   - 更新 `beloong.txt`（保留全部功能与原版切换逻辑），启动游戏核对实际显示与按钮交互。

---

## 7. 待确认细节（评审意见）

请你审阅上述设计文档，确认以下几点即可正式开工（如有任何想改的地方请直接提出）：
1. **道具点缀**：青龙坐在临水美人靠上时，你更倾向 **空手自然倚栏**，还是 **手持一柄像素风青竹折扇 / 素瓷茶盏**？
2. **循环时长与包体倾向**：更看重 **5.5 秒完整双连眨眼大循环**（约 20~35 MB），还是 **4.0 秒精简循环**（约 12~20 MB，包体更轻）？
3. **按钮位置**：保持「**左青龙 + 右侧纵列按钮 + 右上国风 LOGO + 底部图标栏**」的经典视觉动线，是否符合你的预期？
