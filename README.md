# 月汐 LUNE

在酒馆助手的预设脚本里导入 Lune-Local.json，开启后点击右侧月亮。请使用提供 getPreset、replacePreset、getLoadedPresetName 与 substitudeMacros 的酒馆助手版本。避免同时启用原白羽脚本，否则关闭集成开关时，独立脚本仍然在工作。

- 月亮可以拖动。× 只收起面板，音乐继续播放。关脚本或换预设会移除悬浮窗、停止音频并撤销事件。每个想使用的预设都要启用脚本。全局脚本在换预设后需重新启用。
- 预设页直接改当前生效的条目开关，不覆盖原始预设文件。按预设名、条目 ID 记住每套开关，新增项保持原状。切换后如有新增项，可另存新名字。未加入提示顺序的条目仅展示。点垃圾桶后再次确认才删除配置。
- 配置与听歌记录使用酒馆账户存储，缺少该接口时回退到同站浏览器存储。同名预设共用配置。收藏与最近播放不按角色分开。
- 搜歌会将关键词发给 GD、Audius、Archive、Apple。网易云 ID 可交给 Meting 备用解析。故障时尝试同歌名和歌手的其他来源。地区、跨域、授权、音源限流及浏览器自动播放限制都可能影响结果。不保证找到完整歌曲。
- 守门人默认关闭。启用后针对 Gemini 4 Neon、Carbon 及缩写修改当次生成参数，过滤冲突指令和历史助手推演。可选 low 档与保留历史推演。实际效果依赖模型和中转支持。

## 开发

Node 20 或以上执行 node build.cjs 生成独立导入包、lune.js 和预览 index.html。传入已部署的 HTTPS 目录地址作为第一个参数可以再生成远程导入 JSON。选用支持跨域和 JavaScript MIME 的地址，例如固定到发布提交的 jsDelivr GitHub 地址。远程脚本拥有酒馆脚本权限，请只选可信版本。
开发文件按 shell、presets、sources、radio、gate、mount、glass 分开维护。demo.js 只在预览页中使用。
测试在装有 playwright 和 Chromium 的环境执行 node check.cjs。需要本机 Chromium 路径时设置 CHROME_PATH。示例歌曲由浏览器合成。
