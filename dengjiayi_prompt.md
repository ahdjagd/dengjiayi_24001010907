# 开发指令记录

> 每向 AI 发出一次开发指令，按 `时间 | 提示词全文 | 大模型名称` 追加记录，禁止覆盖历史内容。

| 时间 | 提示词全文 | 大模型名称 |
| --- | --- | --- |
| 2026-11-30 15:56 | 基于 vibe coding 的全栈项目开发基本流程 （零）安装 node.js 24 以上版本、cnpm；（一）创建项目文件夹并设立规则 AGENTS.md；（二）初始化项目：1、git init + .gitignore（排除 node_modules、.env）+ 首次提交；2、按 AGENTS.md 规则创建前后端目录骨架、安装依赖；3、创建前端首页 index.html，包括姓名、学号、项目名称、项目类别（自选、模仿），所有完成的 html 页面的超链接，有 canvas 背景动画，主体是页面链接导航，页面美观；4、创建 readme.md，在根目录下，包括学号、姓名。 | DeepSeek-V4.1-Flash |
| 2026-11-30 16:24 | （三）运行和查看项目。创建运行后台的 bat 文件，在根目录下。（四）测试数据库链接：创建 database.html 页面，输入用户名、密码，链接数据库，数据库使用 mysql，成功和错误都有提示，默认用户名 root，密码 root（实测密码为 @DJy***369，已写入 backend/.env）。（五）完成科技新闻列表页面，新闻的数据存在数据库表里，网页显示后端接口链接和数据内容。（六）完成图文列表，图片可以使用网络图片或创建图片，创建一个新的表，网页显示后端接口链接和数据内容。 | DeepSeek-V4.1-Flash |
| 2026-11-30 16:30 | 好的，执行吧（启动后台并打开项目；随后继续开发规划中的图书列表模块：新建 deng_book 表 20 条数据、/api/books 接口与图书列表页面） | DeepSeek-V4.1-Flash |
| 2026-12-03 10:00 | 阶段2：git 提交。需求分析，solo 模式的 /spec 或 /plan 方式下进行系统规划，扩展确定。你的题目：图书展览平台；项目：移动端；git 仓库地址：https://github.com/ahdjagd/dengjiayi_24001010907.git；硅基流动 api-key（省略）；首页仿照首页.jpg 完成（后改为原创设计）。决策：就地改造现有项目、路径 A 本地 MySQL、扩展选择收藏与足迹 + 评论互动。 | DeepSeek-V4.1-Flash |
| 2026-12-03 10:25 | 按批准的系统规划执行 P1：新建 deng_exhibition.sql，重建 deng_user / deng_exhibition / deng_exhibit / deng_favorite / deng_history / deng_comment 六张表，每表 20 条真实业务测试数据，并执行建库。 | DeepSeek-V4.1-Flash |
| 2026-12-03 10:50 | 执行 P2：实现认证（注册/登录/当前用户/资料修改，bcrypt + JWT）与公开读取接口（/api/home 聚合、展览列表与详情、展品列表与详情、展品评论读取、全局搜索），统一 {code,msg,data} 响应，删除旧新闻/图文/图书后端代码与旧 SQL。 | DeepSeek-V4.1-Flash |
