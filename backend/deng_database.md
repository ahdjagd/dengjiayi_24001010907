<!--
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-11-30 | 大模型：DeepSeek-V4.1-Flash
-->

# deng_database.md · 数据库记录

> 每次建表、改表或插入数据后按执行顺序追加对应 SQL，禁止覆盖历史内容；仅凭本文件即可在新机器上完整重建数据库。

## 2026-11-30 16:24 建库、建表与测试数据（deng_news 20 条、deng_gallery 20 条）
```sql
-- 姓名：邓嘉毅 | 学号：24001010907
-- 时间：2026-11-30 | 大模型：DeepSeek-V4.1-Flash
-- deng_init.sql —— 图书借阅管理系统数据库初始化脚本（建库 + 建表 + 测试数据）

CREATE DATABASE IF NOT EXISTS `deng_library` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE `deng_library`;

-- ----------------------------
-- 表 1：deng_news 科技新闻表
-- ----------------------------
CREATE TABLE IF NOT EXISTS `deng_news` (
  `deng_id` INT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '新闻主键',
  `deng_title` VARCHAR(200) NOT NULL COMMENT '新闻标题',
  `deng_summary` VARCHAR(500) NOT NULL COMMENT '新闻摘要',
  `deng_content` TEXT NOT NULL COMMENT '新闻正文',
  `deng_source` VARCHAR(100) NOT NULL COMMENT '来源媒体',
  `deng_author` VARCHAR(60) NOT NULL COMMENT '作者',
  `deng_category` VARCHAR(50) NOT NULL COMMENT '科技分类',
  `deng_cover` VARCHAR(500) DEFAULT NULL COMMENT '封面图地址',
  `deng_view_count` INT UNSIGNED NOT NULL DEFAULT 0 COMMENT '浏览量',
  `deng_publish_time` DATETIME NOT NULL COMMENT '发布时间',
  PRIMARY KEY (`deng_id`),
  KEY `deng_idx_news_time` (`deng_publish_time`),
  KEY `deng_idx_news_category` (`deng_category`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='科技新闻表';

INSERT INTO `deng_news`
(`deng_title`, `deng_summary`, `deng_content`, `deng_source`, `deng_author`, `deng_category`, `deng_view_count`, `deng_publish_time`)
VALUES
('国产开源大模型发布新版，推理成本下降四成', '新版模型在中文推理与代码生成两项基准上均有提升，单次调用成本较上一代下降约四成。', '研发团队在最新版本中重构了注意力计算与 KV 缓存策略，使得长文本场景下的显存占用明显下降。官方基准显示，中文阅读理解与代码生成得分分别提升 3.6 与 4.1 个百分点。多家云服务商已同步上线该模型，开发者可按 token 计费调用。', '科技日报', '李明', '人工智能', 12860, '2026-11-28 09:20:00'),
('3纳米以下工艺突破：环栅晶体管进入试产阶段', '国内首条面向 2 纳米节点的环栅晶体管试验线完成通线，良率进入爬坡阶段。', '环栅晶体管通过栅极全包围沟道，显著改善了短沟道效应。试验线采用新型高迁移率沟道材料，配合背面供电方案，在同等功耗下性能提升约 15%。产线预计明年启动小批量客户验证。', '半导体观察', '陈曦', '芯片半导体', 9432, '2026-11-27 14:05:00'),
('我国科研团队实现2000公里级量子密钥分发', '基于可信中继与新型单光子探测器的方案，在真实光纤链路上完成超长距离量子密钥分发。', '研究团队优化了探测器暗计数与时钟同步方案，将密钥生成率提升至可实用水平。该成果为跨区域量子保密通信骨干网建设提供了关键技术支撑，下一步将开展城际组网验证。', '中国科学报', '王卓', '量子科技', 7621, '2026-11-26 10:40:00'),
('可回收液氧甲烷火箭完成首次海上平台回收', '火箭一子级在海上平台实现垂直回收，复用次数目标为二十次以上。', '本次任务验证了发动机多次点火、栅格舵姿控与海上晃动条件下的着陆支腿锁定等关键技术。回收后一子级状态良好，已完成检测并转入复用流程，单公斤发射成本有望进一步下降。', '航天视点', '赵一鸣', '航天探索', 18902, '2026-11-25 20:15:00'),
('固态电池中试线投产，能量密度达到420Wh/kg', '采用硫化物电解质的固态电芯完成中试下线，循环 800 次后容量保持率超过 90%。', '产线通过干法电极与等静压工艺解决了固固界面接触难题。首批电芯将用于高端电动车小批量装车验证，企业计划两年内将成本降至液态锂电池的 1.3 倍以内。', '新能源前沿', '孙悦', '新能源', 10234, '2026-11-24 11:30:00'),
('人形机器人进入汽车总装车间完成柔性装配', '人形机器人承担内饰件搬运与螺栓预紧任务，单班次作业成功率达到 98%。', '该机器人通过视觉与力控融合实现柔性抓取，可在不改动产线布局的前提下替换重复性工位。工厂方面表示，下一步将扩展到质检与物流环节，并建立人机协作安全规范。', '智能制造周刊', '周立', '机器人', 8765, '2026-11-23 16:00:00'),
('AI辅助药物设计平台上线，缩短先导化合物筛选周期', '平台整合分子生成与性质预测模型，将先导化合物筛选周期从数月压缩到两周。', '平台内置蛋白质结构预测与自由能计算模块，可在生成阶段直接过滤毒性高、可合成性差的候选分子。已有三家药企在抗肿瘤与代谢类靶点上开展联合验证。', '生物医药观察', '吴桐', '生物医疗', 6432, '2026-11-22 09:10:00'),
('国家超算中心发布新一代异构算力平台', '平台整机浮点算力较上一代提升两倍，支持大规模模型训练与科学计算混合调度。', '新平台采用高速互联网络与统一内存编址，作业调度系统可按任务类型自动分配加速卡资源。中心同时开放了面向高校的免费机时申请通道，重点支持气候模拟与新材料计算。', '算力中国', '郑凯', '人工智能', 5310, '2026-11-21 15:45:00'),
('6G太赫兹通信外场试验速率突破100Gbps', '在 220GHz 频段的外场试验中，单用户下行速率达到 100Gbps，传输距离超过 500 米。', '试验采用新型光子辅助太赫兹收发模块，配合大规模天线阵列与波束跟踪算法。团队表示将重点解决雨衰与遮挡问题，为 6G 超高速短距接入场景积累工程数据。', '通信世界', '冯雪', '通信网络', 7218, '2026-11-20 13:25:00'),
('光计算芯片实现100TFLOPs片上算力', '基于硅光集成的计算芯片在矩阵运算任务上达到 100TFLOPs 等效算力，功耗仅为电芯片的三分之一。', '芯片将光学调制器与探测器阵列集成在同一衬底上，通过波长复用实现并行矩阵乘法。研究团队已在图像识别与语音降噪任务上完成验证，下一步将攻关光电协同编译工具链。', '半导体观察', '陈曦', '芯片半导体', 11340, '2026-11-19 10:00:00'),
('脑机接口临床试验实现中文语句实时解码', '柔性电极阵列帮助受试者以每分钟 30 字的速度输出中文语句，准确率超过 92%。', '研究团队构建了中文音素与语义联合解码模型，显著降低了对个体校准数据的依赖。试验已通过伦理审查，后续将扩大样本量并探索无线供能方案。', '生物医药观察', '吴桐', '生物医疗', 15230, '2026-11-18 18:30:00'),
('钠离子储能电站并网，循环寿命超过8000次', '百兆瓦时级钠离子储能电站投入商业运行，度电成本低于同类锂电方案。', '电站采用层状氧化物正极与硬碳负极体系，在零下二十摄氏度仍可保持八成容量。项目方表示将结合风光配储需求扩大规模，并开展长周期运行数据监测。', '新能源前沿', '孙悦', '新能源', 4980, '2026-11-17 09:50:00'),
('端到端自动驾驶大模型获准规模化道路测试', '端到端大模型方案获批在三个城市开展规模化测试，覆盖城区与高速场景。', '该方案将感知、预测与规划统一到单一模型中，通过海量真实驾驶数据训练。监管部门要求测试车辆配备安全员并实时上传运行数据，测试里程目标为五百万公里。', '智能出行报', '周立', '人工智能', 13570, '2026-11-16 14:20:00'),
('超导量子比特相干时间刷新世界纪录', '新型超导量子比特的相干时间达到 1.2 毫秒，为同类器件最高水平。', '团队通过改进衬底表面处理与微波屏蔽设计，降低了二能级缺陷带来的退相干。该结果使单比特门保真度稳定在 99.9% 以上，为构建更大规模量子处理器奠定基础。', '中国科学报', '王卓', '量子科技', 6025, '2026-11-15 11:05:00'),
('国产EDA工具支持5纳米全流程设计', '国产 EDA 工具链完成 5 纳米工艺全流程验证，时序收敛效率提升明显。', '工具集覆盖逻辑综合、布局布线与物理验证，并与国内晶圆厂的 PDK 完成适配。已有设计公司将其用于中端 SoC 项目，官方称可缩短约两成的后端迭代周期。', '半导体观察', '陈曦', '芯片半导体', 8890, '2026-11-14 16:40:00'),
('低空物流无人机航线覆盖200个县域', '低空物流网络已开通常态化航线 1200 条，覆盖 200 个县域，日均配送超过十万单。', '运营方通过机巢与中转站组合实现县域全覆盖，单程最长航线达 80 公里。民航管理部门同步发布低空飞行服务保障方案，明确空域申请与安全间隔要求。', '智能出行报', '赵一鸣', '机器人', 7345, '2026-11-13 08:55:00'),
('新型EUV光刻胶材料实现量产', '国产 EUV 光刻胶完成量产验证，线宽粗糙度指标达到先进节点要求。', '材料采用新型光酸产生剂与聚合物骨架，改善了曝光灵敏度与显影均匀性。量产线年产能可满足国内先进制程试验线需求，后续将推进客户导入认证。', '半导体观察', '刘倩', '芯片半导体', 5120, '2026-11-12 13:10:00'),
('液冷数据中心改造完成，PUE降至1.08', '采用浸没式液冷与余热回收方案后，数据中心年均 PUE 降至 1.08。', '改造覆盖 3000 个机柜，余热用于园区供暖与生活热水。运维数据显示，芯片结温波动降低，服务器故障率同步下降。项目方计划将方案复制到新建园区。', '算力中国', '郑凯', '通信网络', 3980, '2026-11-11 17:35:00'),
('空间站完成舱外科学载荷更换任务', '航天员完成舱外材料暴露试验装置更换，并回收了在轨一年的实验样品。', '本次出舱作业历时六小时，验证了机械臂辅助转运与舱外维修流程。回收样品将用于研究空间辐射与原子氧对材料性能的影响，为长寿命航天器设计提供数据。', '航天视点', '何静', '航天探索', 9240, '2026-11-10 10:25:00'),
('AI大模型通过法律职业资格考试模拟测试', '在标准化模拟测试中，法律大模型的客观题正确率达到 84%，案例分析得分接近及格线以上。', '该模型针对法条引用与案例推理做了专项训练，并引入检索增强以减少事实性错误。开发团队强调，模型定位为辅助工具，不能替代执业律师的判断与责任。', '科技日报', '李明', '人工智能', 16780, '2026-11-09 09:00:00');

-- ----------------------------
-- 表 2：deng_gallery 图文列表
-- ----------------------------
CREATE TABLE IF NOT EXISTS `deng_gallery` (
  `deng_id` INT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '图文主键',
  `deng_title` VARCHAR(200) NOT NULL COMMENT '图文标题',
  `deng_desc` VARCHAR(500) NOT NULL COMMENT '图片说明',
  `deng_image` VARCHAR(500) NOT NULL COMMENT '图片地址',
  `deng_category` VARCHAR(50) NOT NULL COMMENT '所属分类',
  `deng_author` VARCHAR(60) NOT NULL COMMENT '发布者',
  `deng_like_count` INT UNSIGNED NOT NULL DEFAULT 0 COMMENT '点赞数',
  `deng_view_count` INT UNSIGNED NOT NULL DEFAULT 0 COMMENT '浏览量',
  `deng_publish_time` DATETIME NOT NULL COMMENT '发布时间',
  PRIMARY KEY (`deng_id`),
  KEY `deng_idx_gallery_category` (`deng_category`),
  KEY `deng_idx_gallery_time` (`deng_publish_time`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='图文列表';

INSERT INTO `deng_gallery`
(`deng_title`, `deng_desc`, `deng_image`, `deng_category`, `deng_author`, `deng_like_count`, `deng_view_count`, `deng_publish_time`)
VALUES
('城市图书馆的清晨', '阳光穿过高窗落在木质长桌上，一天的阅读从此刻开始。', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Modern%20city%20library%20reading%20room%20at%20sunrise,%20warm%20sunlight%20through%20tall%20windows,%20rows%20of%20bookshelves,%20readers%20studying,%20cinematic%20photography&image_size=landscape_4_3', '馆内空间', '邓嘉毅', 128, 932, '2026-11-28 08:30:00'),
('古籍修复师的案头', '镊子、宣纸与糨糊，修复一页古书往往需要整日。', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Ancient%20Chinese%20book%20restoration%20workshop,%20conservator%20repairing%20old%20pages%20with%20tweezers,%20warm%20lamp%20light,%20close%20up%20photography&image_size=landscape_4_3', '古籍特藏', '邓嘉毅', 216, 1540, '2026-11-27 15:10:00'),
('24小时自习室的灯光', '深夜的自习室仍有灯亮着，桌面摆满笔记与咖啡。', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=24%20hour%20study%20room%20at%20night,%20green%20desk%20lamps,%20students%20studying,%20glass%20wall,%20moody%20photography&image_size=landscape_4_3', '馆内空间', '邓嘉毅', 189, 1205, '2026-11-26 22:40:00'),
('儿童绘本区的彩虹书架', '低矮的彩虹书架让小朋友也能自己取书。', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Colorful%20children%20picture%20book%20area,%20rainbow%20bookshelves,%20soft%20carpet,%20cozy%20library%20interior,%20bright%20colors&image_size=landscape_4_3', '馆内空间', '邓嘉毅', 254, 1866, '2026-11-25 10:15:00'),
('流动书车进社区', '图书车开进社区广场，居民排队借阅。', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Mobile%20library%20van%20parked%20in%20community%20square,%20residents%20borrowing%20books,%20sunny%20afternoon,%20documentary%20photography&image_size=landscape_4_3', '公益服务', '邓嘉毅', 143, 874, '2026-11-24 16:20:00'),
('校园图书馆的旋转楼梯', '书墙环绕的旋转楼梯，是校园里最受欢迎的自习角落。', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Spiral%20staircase%20inside%20a%20modern%20university%20library,%20tall%20bookshelves,%20natural%20light,%20architectural%20photography&image_size=landscape_4_3', '馆内空间', '邓嘉毅', 312, 2340, '2026-11-23 09:05:00'),
('盲文图书阅览室', '志愿者协助视障读者使用盲文图书与听书设备。', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Braille%20reading%20room%20for%20visually%20impaired,%20tactile%20books%20on%20table,%20volunteer%20helping%20a%20reader,%20soft%20daylight&image_size=landscape_4_3', '公益服务', '邓嘉毅', 175, 1092, '2026-11-22 14:35:00'),
('旧书市集的午后', '旧书摊上翻找绝版书，是爱书人的周末仪式。', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Outdoor%20second%20hand%20book%20market,%20stacks%20of%20old%20books,%20afternoon%20light,%20people%20browsing,%20street%20photography&image_size=landscape_4_3', '阅读活动', '邓嘉毅', 268, 1930, '2026-11-21 15:50:00'),
('数字化古籍扫描', '高精度扫描仪把古籍逐页转为数字影像。', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Book%20scanner%20digitizing%20ancient%20Chinese%20manuscripts,%20technician%20operating%20equipment,%20clean%20modern%20lab&image_size=landscape_4_3', '古籍特藏', '邓嘉毅', 131, 806, '2026-11-20 11:25:00'),
('图书馆屋顶花园', '读者把书带到屋顶花园，在绿植间阅读。', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Rooftop%20garden%20of%20a%20library,%20people%20reading%20among%20green%20plants,%20city%20skyline%20in%20background,%20sunset&image_size=landscape_4_3', '馆内空间', '邓嘉毅', 205, 1420, '2026-11-19 17:05:00'),
('深夜还书箱', '雨夜里的还书箱依旧亮着暖灯。', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Library%20book%20return%20box%20at%20night,%20warm%20lamp,%20person%20dropping%20books,%20rain%20reflections%20on%20pavement&image_size=landscape_4_3', '馆内空间', '邓嘉毅', 164, 998, '2026-11-18 21:10:00'),
('书展上的签名会', '作者在书展现场为读者签名。', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Author%20signing%20books%20at%20a%20book%20fair,%20queue%20of%20readers,%20bright%20exhibition%20hall,%20event%20photography&image_size=landscape_4_3', '阅读活动', '邓嘉毅', 118, 762, '2026-11-17 13:45:00'),
('山区的移动图书角', '乡村小学的图书角，是孩子们最期待的角落。', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Reading%20corner%20in%20a%20rural%20mountain%20school,%20wooden%20shelves,%20children%20reading%20books,%20sunbeams&image_size=landscape_4_3', '公益服务', '邓嘉毅', 356, 2488, '2026-11-16 10:30:00'),
('特藏室的羊皮卷', '恒温恒湿特藏室里保存的羊皮卷手稿。', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Rare%20book%20room,%20ancient%20parchment%20manuscripts%20in%20glass%20cases,%20dim%20warm%20lighting,%20museum%20style&image_size=landscape_4_3', '古籍特藏', '邓嘉毅', 142, 913, '2026-11-15 09:40:00'),
('朗读亭里的声音', '隔音朗读亭让读者安心练习朗读。', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Soundproof%20reading%20booth%20in%20a%20library,%20person%20reading%20aloud%20with%20headphones,%20microphone,%20soft%20light&image_size=landscape_4_3', '阅读活动', '邓嘉毅', 97, 655, '2026-11-14 16:55:00'),
('阅览室的自然光', '大窗与长桌，安静得像时间停住。', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Reading%20room%20with%20huge%20windows%20and%20natural%20light,%20long%20wooden%20tables,%20quiet%20atmosphere,%20interior%20photography&image_size=landscape_4_3', '馆内空间', '邓嘉毅', 231, 1712, '2026-11-13 11:20:00'),
('图书馆志愿服务', '志愿者整理归还的图书推车。', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Student%20volunteers%20sorting%20returned%20books%20on%20a%20cart%20in%20a%20library,%20friendly%20atmosphere,%20documentary%20photo&image_size=landscape_4_3', '公益服务', '邓嘉毅', 156, 1024, '2026-11-12 14:05:00'),
('听书设备体验区', '平板与耳机组成的听书体验区。', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Audiobook%20listening%20experience%20zone%20with%20tablets%20and%20headphones,%20modern%20library%20interior,%20warm%20lighting&image_size=landscape_4_3', '阅读活动', '邓嘉毅', 109, 741, '2026-11-11 10:45:00'),
('阅读马拉松现场', '数百名读者同场阅读四小时。', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Reading%20marathon%20event%20in%20a%20large%20hall,%20many%20people%20reading%20together,%20banners%20and%20book%20tables&image_size=landscape_4_3', '阅读活动', '邓嘉毅', 287, 2120, '2026-11-10 09:30:00'),
('图书漂流角', '书架上的留言纸条，让书继续旅行。', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Book%20crossing%20shelf%20with%20handwritten%20notes%20inside%20books,%20cozy%20reading%20corner,%20warm%20lighting&image_size=landscape_4_3', '公益服务', '邓嘉毅', 198, 1360, '2026-11-09 15:15:00');

```


## 2026-11-30 16:30 新增表 deng_book（20 条馆藏数据）

```sql
-- 姓名：邓嘉毅 | 学号：24001010907
-- 时间：2026-11-30 | 大模型：DeepSeek-V4.1-Flash
-- deng_book.sql —— 图书列表数据表与 20 条馆藏测试数据

USE `deng_library`;

CREATE TABLE IF NOT EXISTS `deng_book` (
  `deng_id` INT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '图书主键',
  `deng_title` VARCHAR(200) NOT NULL COMMENT '书名',
  `deng_author` VARCHAR(120) NOT NULL COMMENT '作者',
  `deng_isbn` VARCHAR(32) NOT NULL COMMENT 'ISBN',
  `deng_publisher` VARCHAR(120) NOT NULL COMMENT '出版社',
  `deng_publish_year` SMALLINT UNSIGNED NOT NULL COMMENT '出版年份',
  `deng_category` VARCHAR(50) NOT NULL COMMENT '图书分类',
  `deng_price` DECIMAL(8,2) NOT NULL DEFAULT 0.00 COMMENT '定价',
  `deng_total` INT UNSIGNED NOT NULL DEFAULT 1 COMMENT '馆藏总量',
  `deng_stock` INT UNSIGNED NOT NULL DEFAULT 0 COMMENT '可借数量',
  `deng_location` VARCHAR(60) NOT NULL COMMENT '馆藏位置',
  `deng_summary` VARCHAR(500) NOT NULL COMMENT '内容简介',
  `deng_borrow_count` INT UNSIGNED NOT NULL DEFAULT 0 COMMENT '累计借阅次数',
  `deng_created_at` DATETIME NOT NULL COMMENT '入库时间',
  PRIMARY KEY (`deng_id`),
  UNIQUE KEY `deng_uniq_book_isbn` (`deng_isbn`),
  KEY `deng_idx_book_category` (`deng_category`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='图书列表';

INSERT INTO `deng_book`
(`deng_title`, `deng_author`, `deng_isbn`, `deng_publisher`, `deng_publish_year`, `deng_category`, `deng_price`, `deng_total`, `deng_stock`, `deng_location`, `deng_summary`, `deng_borrow_count`, `deng_created_at`)
VALUES
('深入理解计算机系统（第3版）', 'Randal E. Bryant / David R. O''Hallaron', '9787111544937', '机械工业出版社', 2016, '计算机', 139.00, 6, 2, 'A区-01架-02层', '从程序员视角贯通硬件与软件，讲解数据表示、汇编、内存层次与并发编程。', 128, '2026-09-01 09:00:00'),
('算法导论（原书第3版）', 'Thomas H. Cormen 等', '9787111407010', '机械工业出版社', 2013, '计算机', 128.00, 5, 1, 'A区-01架-03层', '系统讲解排序、图论、动态规划与复杂度分析，是算法课程的经典教材。', 116, '2026-09-01 09:10:00'),
('JavaScript高级程序设计（第4版）', 'Matt Frisbie', '9787115545381', '人民邮电出版社', 2020, '计算机', 129.00, 8, 4, 'A区-02架-01层', '覆盖 ES2019 语法、DOM、异步编程与工程化实践的 JavaScript 权威指南。', 203, '2026-09-01 09:20:00'),
('数据库系统概念（第7版）', 'Abraham Silberschatz 等', '9787111677871', '机械工业出版社', 2021, '计算机', 149.00, 4, 0, 'A区-02架-02层', '从关系模型到分布式数据库，系统讲述数据库设计与事务处理原理。', 87, '2026-09-01 09:30:00'),
('活着', '余华', '9787506365437', '作家出版社', 2012, '文学', 28.00, 10, 5, 'B区-01架-01层', '以福贵的一生讲述普通人在时代洪流中的坚韧与命运。', 356, '2026-09-02 10:00:00'),
('百年孤独', '加西亚·马尔克斯', '9787544253994', '南海出版公司', 2011, '文学', 55.00, 7, 3, 'B区-01架-02层', '布恩迪亚家族七代人的传奇，魔幻现实主义的代表之作。', 289, '2026-09-02 10:10:00'),
('平凡的世界', '路遥', '9787530216781', '北京十月文艺出版社', 2017, '文学', 108.00, 9, 4, 'B区-01架-03层', '以孙少安、孙少平兄弟为主线，描写改革开放年代普通人的奋斗。', 412, '2026-09-02 10:20:00'),
('围城', '钱锺书', '9787020024759', '人民文学出版社', 1991, '文学', 36.00, 6, 2, 'B区-02架-01层', '以方鸿渐的经历讽刺知识分子的处境与婚姻围城。', 178, '2026-09-02 10:30:00'),
('明朝那些事儿（全九册）', '当年明月', '9787559632012', '北京联合出版公司', 2020, '历史', 288.00, 3, 1, 'C区-01架-02层', '用通俗笔法讲述明朝三百年历史，兼顾史实与可读性。', 245, '2026-09-03 09:00:00'),
('万历十五年', '黄仁宇', '9787101052039', '中华书局', 2006, '历史', 42.00, 5, 3, 'C区-01架-03层', '以 1587 年为切口，剖析明代政治制度的深层困境。', 167, '2026-09-03 09:10:00'),
('全球通史', '斯塔夫里阿诺斯', '9787301104828', '北京大学出版社', 2006, '历史', 98.00, 4, 2, 'C区-02架-01层', '从史前文明到现代世界，构建全球视角的历史叙事框架。', 132, '2026-09-03 09:20:00'),
('时间简史', '史蒂芬·霍金', '9787535732309', '湖南科学技术出版社', 2010, '科学', 45.00, 6, 2, 'D区-01架-01层', '面向大众讲解宇宙起源、黑洞与时间箭头的科普经典。', 298, '2026-09-04 10:00:00'),
('物种起源', '达尔文', '9787100069564', '商务印书馆', 2009, '科学', 52.00, 3, 1, 'D区-01架-02层', '进化论奠基之作，阐述自然选择与物种演化的证据。', 96, '2026-09-04 10:10:00'),
('中国哲学简史', '冯友兰', '9787301228258', '北京大学出版社', 2013, '人文', 48.00, 4, 2, 'D区-02架-01层', '以简驭繁梳理中国哲学脉络，适合入门阅读。', 121, '2026-09-04 10:20:00'),
('经济学原理（第8版）', 'N. 格里高利·曼昆', '9787301312866', '北京大学出版社', 2020, '经济', 118.00, 7, 3, 'E区-01架-01层', '以十大原理为主线讲解微观与宏观经济学基础。', 186, '2026-09-05 09:30:00'),
('国富论', '亚当·斯密', '9787100112543', '商务印书馆', 2015, '经济', 68.00, 4, 1, 'E区-01架-02层', '古典经济学奠基之作，论述分工、市场与国民财富来源。', 74, '2026-09-05 09:40:00'),
('管理学（第15版）', '斯蒂芬·罗宾斯', '9787300304565', '中国人民大学出版社', 2022, '经济', 89.00, 5, 2, 'E区-02架-01层', '系统介绍计划、组织、领导与控制四大管理职能。', 108, '2026-09-05 09:50:00'),
('艺术的故事', '贡布里希', '9787807463726', '广西美术出版社', 2008, '艺术', 280.00, 2, 1, 'F区-01架-01层', '从洞穴壁画到现代艺术，最受欢迎的艺术史入门读物。', 143, '2026-09-06 10:10:00'),
('设计中的设计', '原研哉', '9787209040372', '山东人民出版社', 2006, '艺术', 48.00, 4, 2, 'F区-01架-02层', '以日常事物为切入点，讨论设计的本质与留白的美学。', 97, '2026-09-06 10:20:00'),
('西方美术史', '蒋勋', '9787535672674', '湖南美术出版社', 2015, '艺术', 78.00, 3, 0, 'F区-02架-01层', '以时间为轴讲述西方美术流派与代表作品。', 65, '2026-09-06 10:30:00');

```

