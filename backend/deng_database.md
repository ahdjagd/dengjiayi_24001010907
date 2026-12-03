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


## 2026-12-03 10:20 重建移动端图书展览平台数据表（6 表 × 20 条）

> 执行前已用 mysqldump 备份旧库；脚本会删除旧表 deng_news / deng_gallery / deng_book 与旧版展览相关表。

```sql
-- 姓名：邓嘉毅 | 学号：24001010907
-- 时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash
-- deng_exhibition.sql —— 移动端图书展览平台：重建业务表并写入测试数据

USE `deng_library`;
SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS `deng_comment`;
DROP TABLE IF EXISTS `deng_history`;
DROP TABLE IF EXISTS `deng_favorite`;
DROP TABLE IF EXISTS `deng_exhibit`;
DROP TABLE IF EXISTS `deng_exhibition`;
DROP TABLE IF EXISTS `deng_user`;
DROP TABLE IF EXISTS `deng_news`;
DROP TABLE IF EXISTS `deng_gallery`;
DROP TABLE IF EXISTS `deng_book`;

SET FOREIGN_KEY_CHECKS = 1;

-- ----------------------------
-- 表 1：deng_user 用户
-- ----------------------------
CREATE TABLE `deng_user` (
  `deng_id` INT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '用户主键',
  `deng_username` VARCHAR(40) NOT NULL COMMENT '登录名',
  `deng_password` VARCHAR(100) NOT NULL COMMENT 'bcrypt 密码哈希',
  `deng_nickname` VARCHAR(40) NOT NULL COMMENT '昵称',
  `deng_avatar` VARCHAR(200) NOT NULL DEFAULT '/images/avatars/deng_avatar_01.jpg' COMMENT '头像',
  `deng_role` ENUM('user','admin') NOT NULL DEFAULT 'user' COMMENT '角色',
  `deng_status` TINYINT NOT NULL DEFAULT 1 COMMENT '1 正常 0 禁用',
  `deng_created_at` DATETIME NOT NULL COMMENT '注册时间',
  PRIMARY KEY (`deng_id`),
  UNIQUE KEY `deng_uniq_username` (`deng_username`),
  KEY `deng_idx_user_role` (`deng_role`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='用户表';

INSERT INTO `deng_user`
(`deng_username`, `deng_password`, `deng_nickname`, `deng_avatar`, `deng_role`, `deng_status`, `deng_created_at`)
VALUES
('admin', '$2b$10$68xrZUj8GksZoc59Nokw5ucuctg4I6pNxt61yA9nU3MYXbCR4Xtoe', '策展人邓嘉毅', '/images/avatars/deng_avatar_01.jpg', 'admin', 1, '2026-08-01 09:00:00'),
('reader01', '$2b$10$68xrZUj8GksZoc59Nokw5ucuctg4I6pNxt61yA9nU3MYXbCR4Xtoe', '书虫小林', '/images/avatars/deng_avatar_02.jpg', 'user', 1, '2026-08-03 10:12:00'),
('reader02', '$2b$10$68xrZUj8GksZoc59Nokw5ucuctg4I6pNxt61yA9nU3MYXbCR4Xtoe', '夜读的阿岚', '/images/avatars/deng_avatar_03.jpg', 'user', 1, '2026-08-05 21:30:00'),
('reader03', '$2b$10$68xrZUj8GksZoc59Nokw5ucuctg4I6pNxt61yA9nU3MYXbCR4Xtoe', '纸上旅人', '/images/avatars/deng_avatar_04.jpg', 'user', 1, '2026-08-08 14:05:00'),
('reader04', '$2b$10$68xrZUj8GksZoc59Nokw5ucuctg4I6pNxt61yA9nU3MYXbCR4Xtoe', '绘本妈妈', '/images/avatars/deng_avatar_05.jpg', 'user', 1, '2026-08-11 16:40:00'),
('reader05', '$2b$10$68xrZUj8GksZoc59Nokw5ucuctg4I6pNxt61yA9nU3MYXbCR4Xtoe', '古籍爱好者', '/images/avatars/deng_avatar_06.jpg', 'user', 1, '2026-08-14 09:25:00'),
('reader06', '$2b$10$68xrZUj8GksZoc59Nokw5ucuctg4I6pNxt61yA9nU3MYXbCR4Xtoe', '城市漫游者', '/images/avatars/deng_avatar_07.jpg', 'user', 1, '2026-08-17 19:10:00'),
('reader07', '$2b$10$68xrZUj8GksZoc59Nokw5ucuctg4I6pNxt61yA9nU3MYXbCR4Xtoe', '半亩书田', '/images/avatars/deng_avatar_08.jpg', 'user', 1, '2026-08-20 11:55:00'),
('reader08', '$2b$10$68xrZUj8GksZoc59Nokw5ucuctg4I6pNxt61yA9nU3MYXbCR4Xtoe', '书页间的猫', '/images/avatars/deng_avatar_09.jpg', 'user', 1, '2026-08-23 20:35:00'),
('reader09', '$2b$10$68xrZUj8GksZoc59Nokw5ucuctg4I6pNxt61yA9nU3MYXbCR4Xtoe', '山间读书人', '/images/avatars/deng_avatar_10.jpg', 'user', 1, '2026-08-26 08:45:00'),
('reader10', '$2b$10$68xrZUj8GksZoc59Nokw5ucuctg4I6pNxt61yA9nU3MYXbCR4Xtoe', '旧书新读', '/images/avatars/deng_avatar_11.jpg', 'user', 1, '2026-09-01 15:20:00'),
('reader11', '$2b$10$68xrZUj8GksZoc59Nokw5ucuctg4I6pNxt61yA9nU3MYXbCR4Xtoe', '墨香小筑', '/images/avatars/deng_avatar_12.jpg', 'user', 1, '2026-09-04 13:05:00'),
('reader12', '$2b$10$68xrZUj8GksZoc59Nokw5ucuctg4I6pNxt61yA9nU3MYXbCR4Xtoe', '周末书友', '/images/avatars/deng_avatar_13.jpg', 'user', 1, '2026-09-07 10:40:00'),
('reader13', '$2b$10$68xrZUj8GksZoc59Nokw5ucuctg4I6pNxt61yA9nU3MYXbCR4Xtoe', '展馆常客', '/images/avatars/deng_avatar_14.jpg', 'user', 1, '2026-09-10 18:15:00'),
('reader14', '$2b$10$68xrZUj8GksZoc59Nokw5ucuctg4I6pNxt61yA9nU3MYXbCR4Xtoe', '沉浸阅读者', '/images/avatars/deng_avatar_15.jpg', 'user', 1, '2026-09-13 09:50:00'),
('reader15', '$2b$10$68xrZUj8GksZoc59Nokw5ucuctg4I6pNxt61yA9nU3MYXbCR4Xtoe', '一页知秋', '/images/avatars/deng_avatar_16.jpg', 'user', 1, '2026-09-16 17:35:00'),
('reader16', '$2b$10$68xrZUj8GksZoc59Nokw5ucuctg4I6pNxt61yA9nU3MYXbCR4Xtoe', '书展志愿者', '/images/avatars/deng_avatar_17.jpg', 'user', 1, '2026-09-19 12:20:00'),
('reader17', '$2b$10$68xrZUj8GksZoc59Nokw5ucuctg4I6pNxt61yA9nU3MYXbCR4Xtoe', '慢读主义者', '/images/avatars/deng_avatar_18.jpg', 'user', 1, '2026-09-22 21:05:00'),
('reader18', '$2b$10$68xrZUj8GksZoc59Nokw5ucuctg4I6pNxt61yA9nU3MYXbCR4Xtoe', '读库观察员', '/images/avatars/deng_avatar_19.jpg', 'user', 1, '2026-09-25 11:45:00'),
('reader19', '$2b$10$68xrZUj8GksZoc59Nokw5ucuctg4I6pNxt61yA9nU3MYXbCR4Xtoe', '新书尝鲜者', '/images/avatars/deng_avatar_20.jpg', 'user', 1, '2026-09-28 16:30:00');

-- ----------------------------
-- 表 2：deng_exhibition 展览
-- ----------------------------
CREATE TABLE `deng_exhibition` (
  `deng_id` INT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '展览主键',
  `deng_title` VARCHAR(100) NOT NULL COMMENT '展览名称',
  `deng_subtitle` VARCHAR(120) NOT NULL COMMENT '副标题',
  `deng_cover` VARCHAR(200) NOT NULL COMMENT '封面图',
  `deng_category` VARCHAR(20) NOT NULL COMMENT '分类',
  `deng_city` VARCHAR(20) NOT NULL COMMENT '城市',
  `deng_venue` VARCHAR(100) NOT NULL COMMENT '场馆',
  `deng_start_date` DATE NOT NULL COMMENT '开始日期',
  `deng_end_date` DATE NOT NULL COMMENT '结束日期',
  `deng_status` ENUM('upcoming','ongoing','ended') NOT NULL COMMENT '状态',
  `deng_organizer` VARCHAR(80) NOT NULL COMMENT '主办方',
  `deng_ticket_price` DECIMAL(8,2) NOT NULL DEFAULT 0.00 COMMENT '票价',
  `deng_summary` VARCHAR(300) NOT NULL COMMENT '简介',
  `deng_content` TEXT NOT NULL COMMENT '展览详情',
  `deng_view_count` INT UNSIGNED NOT NULL DEFAULT 0 COMMENT '浏览量',
  `deng_created_at` DATETIME NOT NULL COMMENT '创建时间',
  PRIMARY KEY (`deng_id`),
  KEY `deng_idx_exhibition_status` (`deng_status`),
  KEY `deng_idx_exhibition_category` (`deng_category`),
  KEY `deng_idx_exhibition_start` (`deng_start_date`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='展览表';

INSERT INTO `deng_exhibition`
(`deng_title`, `deng_subtitle`, `deng_cover`, `deng_category`, `deng_city`, `deng_venue`, `deng_start_date`, `deng_end_date`, `deng_status`, `deng_organizer`, `deng_ticket_price`, `deng_summary`, `deng_content`, `deng_view_count`, `deng_created_at`)
VALUES
('上海国际童书展', '童话世界的入口', '/images/exhibitions/deng_exhibition_01.jpg', '童书', '上海', '上海世博展览馆', '2026-11-28', '2026-12-06', 'ongoing', '上海书展组委会', 60.00, '汇集国内外三百余家童书出版机构，设置绘本剧场与亲子共读区。', '本届童书展以“童话世界的入口”为主题，设置原创绘本馆、国际插画展、亲子共读区和作家见面会四大板块。现场每天安排四场绘本剧演出，并开放插画工作坊供小读者体验。', 2680, '2026-10-01 09:00:00'),
('北京冬季书展', '围炉读好书', '/images/exhibitions/deng_exhibition_02.jpg', '综合', '北京', '国家会议中心', '2026-11-25', '2026-12-10', 'ongoing', '北京出版集团', 0.00, '冬季大型综合书展，设人文、社科、科技与生活四大主题馆。', '书展以“围炉读好书”为主题，联合两百余家出版社展出近十万种图书。现场设置新书首发区、作者沙龙与旧书交换角，并推出面向高校读者的阅读打卡活动。', 3120, '2026-10-01 09:10:00'),
('深圳设计书展', '纸上的设计力', '/images/exhibitions/deng_exhibition_03.jpg', '设计', '深圳', '海上世界文化艺术中心', '2026-11-20', '2026-12-08', 'ongoing', '深圳设计周组委会', 80.00, '聚焦平面设计与书籍装帧，展示年度最美图书与设计师手稿。', '展览以“纸上的设计力”为主题，呈现年度书籍设计获奖作品、字体设计专题与手工装帧工坊。观众可现场体验活字印刷与骑缝装订，并参与设计师对谈。', 1890, '2026-10-01 09:20:00'),
('杭州西湖书市', '湖畔书香', '/images/exhibitions/deng_exhibition_04.jpg', '综合', '杭州', '西湖文化广场', '2026-11-26', '2026-12-07', 'ongoing', '杭州文化广电集团', 0.00, '湖畔露天书市，夜间设置诗歌朗读与民谣演出。', '书市沿湖布置六十个主题书摊，白天以旧书与二手书交易为主，夜间转为诗歌朗读与小型音乐会。现场提供湖边阅读椅，鼓励读者带一本自己的书来交换。', 2250, '2026-10-01 09:30:00'),
('成都天府书展', '巴蜀阅读生活', '/images/exhibitions/deng_exhibition_05.jpg', '文学', '成都', '中国西部国际博览城', '2026-11-22', '2026-12-09', 'ongoing', '成都传媒集团', 40.00, '以巴蜀文学为主线，展出地方文献与作家手稿。', '展览梳理巴蜀地区现当代文学脉络，展出作家手稿、初版本与地方文献，并设置“方言朗读亭”。周末安排川剧念白与文学对谈，呈现阅读与地域文化的关系。', 1740, '2026-10-01 09:40:00'),
('苏州古籍特展', '宋刻元椠之美', '/images/exhibitions/deng_exhibition_06.jpg', '古籍', '苏州', '苏州博物馆', '2026-11-18', '2026-12-12', 'ongoing', '苏州博物馆', 50.00, '展出馆藏宋元刻本与修复成果，配套雕版印刷体验。', '特展精选馆藏宋元刻本二十余种，配合古籍修复流程展示与雕版印刷体验。展厅保持恒温恒湿，设置放大镜阅读台，方便观众观察版刻细节与纸张纹理。', 1460, '2026-10-01 09:50:00'),
('南京文学之都书展', '与世界文学对话', '/images/exhibitions/deng_exhibition_07.jpg', '文学', '南京', '南京国际展览中心', '2026-12-15', '2026-12-25', 'upcoming', '南京市委宣传部', 0.00, '世界文学之都主题展，设多语种翻译与诗歌单元。', '书展围绕“世界文学之都”品牌，设置多语种翻译展区、外国文学主题书架与诗歌朗诵舞台。同期举办翻译工作坊，邀请译者分享文本转换中的取舍。', 860, '2026-10-02 10:00:00'),
('西安丝路书香展', '丝路文明与阅读', '/images/exhibitions/deng_exhibition_08.jpg', '综合', '西安', '西安曲江国际会展中心', '2026-12-18', '2026-12-28', 'upcoming', '西安曲江新区管委会', 30.00, '沿丝路文明线索组织主题书展与文创市集。', '展览以丝路文明为线索，串联历史、考古、旅行与艺术类图书，并设置丝路主题文创市集。现场安排敦煌壁画临摹体验与历史学者讲座。', 720, '2026-10-02 10:10:00'),
('广州岭南书香节', '南国书香', '/images/exhibitions/deng_exhibition_09.jpg', '综合', '广州', '广交会展馆', '2026-12-20', '2027-01-05', 'upcoming', '南方出版传媒', 0.00, '岭南文化主题书展，覆盖粤语阅读与侨乡文献。', '书香节设置岭南文化、粤语阅读、侨乡文献与生活美学四大展区，邀请本地作家与出版人参与对谈。现场提供粤语童谣绘本共读与广式茶点体验。', 640, '2026-10-02 10:20:00'),
('武汉江城读书节', '长江边的阅读', '/images/exhibitions/deng_exhibition_10.jpg', '文学', '武汉', '武汉国际博览中心', '2026-12-12', '2026-12-22', 'upcoming', '武汉出版集团', 0.00, '以长江文化为主题的阅读节，设江畔夜读单元。', '读书节以长江文化为主线，组织长江主题图书展、江畔夜读与城市作家分享会。展区特设“桥梁与城市”图文墙，呈现武汉的城市记忆。', 580, '2026-10-02 10:30:00'),
('厦门海峡书展', '海岛与书', '/images/exhibitions/deng_exhibition_11.jpg', '艺术', '厦门', '厦门国际会展中心', '2027-01-08', '2027-01-18', 'upcoming', '厦门市文化和旅游局', 45.00, '海岛主题艺术书展，集合摄影集与独立出版。', '书展以“海岛与书”为主题，集中展示摄影集、独立出版与手工书，并设置海边阅读装置。现场邀请摄影师分享岛屿影像的拍摄与编辑过程。', 420, '2026-10-02 10:40:00'),
('青岛海洋阅读展', '向海而读', '/images/exhibitions/deng_exhibition_12.jpg', '童书', '青岛', '青岛国际会展中心', '2027-01-15', '2027-01-25', 'upcoming', '青岛出版集团', 35.00, '海洋科普童书展，配套航海模型与互动实验。', '展览面向亲子家庭，展出海洋科普童书与立体书，设置航海模型展示与潮汐互动实验。每周末安排海洋馆讲解员进行主题导览。', 390, '2026-10-02 10:50:00'),
('天津海河书市', '河岸书香', '/images/exhibitions/deng_exhibition_13.jpg', '综合', '天津', '天津梅江会展中心', '2026-10-10', '2026-10-20', 'ended', '天津出版传媒集团', 0.00, '海河沿岸综合书市，主打旧书与地方文献。', '书市沿河设置旧书摊位与地方文献专区，配合相声与曲艺演出。活动期间推出“一本书换一张明信片”的互动，鼓励读者交流藏书。', 1980, '2026-09-01 09:00:00'),
('重庆山城书展', '立体城市的阅读', '/images/exhibitions/deng_exhibition_14.jpg', '文学', '重庆', '重庆国际博览中心', '2026-10-05', '2026-10-18', 'ended', '重庆出版集团', 30.00, '以山城空间为线索的文学主题展。', '展览以山城立体空间为线索，串联城市文学、方言写作与摄影集，设置坡道阅读区与夜景朗读会，呈现阅读与城市地形的关系。', 2100, '2026-09-01 09:10:00'),
('长沙岳麓书会', '岳麓山下读书时', '/images/exhibitions/deng_exhibition_15.jpg', '古籍', '长沙', '湖南国际会展中心', '2026-09-20', '2026-10-02', 'ended', '中南出版传媒', 0.00, '湖湘文献与书院文化主题书会。', '书会围绕岳麓书院与湖湘文献展开，展出地方志、书院刻本与近现代湘籍作家作品。现场设置拓印体验与古籍装订演示。', 1560, '2026-08-20 09:00:00'),
('昆明春城书市', '四季如春的阅读', '/images/exhibitions/deng_exhibition_16.jpg', '综合', '昆明', '昆明滇池国际会展中心', '2026-09-10', '2026-09-22', 'ended', '云南出版集团', 0.00, '面向家庭读者的综合书市，设自然观察专区。', '书市设置自然观察、民族文化和亲子阅读三个专区，配合植物标本展示与户外观察活动，倡导在自然中阅读。', 1220, '2026-08-20 09:10:00'),
('郑州中原书展', '中原文脉', '/images/exhibitions/deng_exhibition_17.jpg', '文学', '郑州', '郑州国际会展中心', '2026-09-01', '2026-09-12', 'ended', '中原出版传媒集团', 20.00, '中原文化与当代文学主题展。', '展览以中原文脉为主题，展出地方文献、考古报告与当代文学作品，并设置“黄河故事”图文展区，邀请作家进行现场分享。', 1180, '2026-08-01 09:00:00'),
('合肥科创书展', '科技与人文', '/images/exhibitions/deng_exhibition_18.jpg', '设计', '合肥', '合肥滨湖国际会展中心', '2026-08-20', '2026-09-01', 'ended', '安徽出版集团', 25.00, '科技阅读与信息设计主题书展。', '书展聚焦科技阅读与信息可视化，展出科普图书、数据可视化作品与交互装置，安排科研工作者与设计师的跨界对谈。', 980, '2026-07-25 09:00:00'),
('哈尔滨冰城书市', '冰雪里的暖读', '/images/exhibitions/deng_exhibition_19.jpg', '综合', '哈尔滨', '哈尔滨国际会展体育中心', '2026-08-05', '2026-08-18', 'ended', '黑龙江出版集团', 0.00, '夏季冰城书市，设东北文学与冰雪文化专区。', '书市设置东北文学、冰雪文化与俄语阅读三个专区，配合手风琴演出与俄式茶饮体验，呈现边城阅读的独特气质。', 860, '2026-07-10 09:00:00'),
('三亚海岛书展', '海边翻书', '/images/exhibitions/deng_exhibition_20.jpg', '艺术', '三亚', '三亚湾红树林会展中心', '2026-07-20', '2026-08-02', 'ended', '海南出版社', 40.00, '海岛艺术与旅行图书主题展。', '展览以海岛艺术与旅行阅读为主题，展出摄影集、旅行文学与海洋主题艺术书，设置露天阅读区与日落朗读会。', 740, '2026-07-01 09:00:00');

-- ----------------------------
-- 表 3：deng_exhibit 展品
-- ----------------------------
CREATE TABLE `deng_exhibit` (
  `deng_id` INT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '展品主键',
  `deng_exhibition_id` INT UNSIGNED NOT NULL COMMENT '所属展览',
  `deng_title` VARCHAR(100) NOT NULL COMMENT '书名',
  `deng_author` VARCHAR(80) NOT NULL COMMENT '作者',
  `deng_publisher` VARCHAR(80) NOT NULL COMMENT '出版社',
  `deng_publish_year` SMALLINT UNSIGNED NOT NULL COMMENT '出版年份',
  `deng_category` VARCHAR(20) NOT NULL COMMENT '分类',
  `deng_isbn` VARCHAR(32) NOT NULL COMMENT 'ISBN',
  `deng_cover` VARCHAR(200) NOT NULL COMMENT '书封图',
  `deng_price` DECIMAL(8,2) NOT NULL DEFAULT 0.00 COMMENT '定价',
  `deng_booth` VARCHAR(20) NOT NULL COMMENT '展位号',
  `deng_summary` VARCHAR(300) NOT NULL COMMENT '简介',
  `deng_detail` TEXT NOT NULL COMMENT '详细介绍',
  `deng_is_featured` TINYINT NOT NULL DEFAULT 0 COMMENT '1 精选',
  `deng_view_count` INT UNSIGNED NOT NULL DEFAULT 0 COMMENT '浏览量',
  `deng_created_at` DATETIME NOT NULL COMMENT '创建时间',
  PRIMARY KEY (`deng_id`),
  UNIQUE KEY `deng_uniq_exhibit_isbn` (`deng_isbn`),
  KEY `deng_idx_exhibit_exhibition` (`deng_exhibition_id`),
  KEY `deng_idx_exhibit_category` (`deng_category`),
  CONSTRAINT `deng_fk_exhibit_exhibition` FOREIGN KEY (`deng_exhibition_id`) REFERENCES `deng_exhibition` (`deng_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='展品表';

INSERT INTO `deng_exhibit`
(`deng_exhibition_id`, `deng_title`, `deng_author`, `deng_publisher`, `deng_publish_year`, `deng_category`, `deng_isbn`, `deng_cover`, `deng_price`, `deng_booth`, `deng_summary`, `deng_detail`, `deng_is_featured`, `deng_view_count`, `deng_created_at`)
VALUES
(5, '活着', '余华', '作家出版社', 2012, '文学', '9787506365437', '/images/exhibits/deng_exhibit_01.jpg', 28.00, 'A01', '以福贵的一生讲述普通人在时代洪流中的坚韧。', '小说以主人公福贵的自述展开，从富家子弟到一无所有，经历战争、饥荒与亲人离散。作者用克制的语言写出生命的重量，也让读者重新理解“活着”本身的意义。', 1, 1860, '2026-10-01 10:00:00'),
(7, '百年孤独', '加西亚·马尔克斯', '南海出版公司', 2011, '文学', '9787544253994', '/images/exhibits/deng_exhibit_02.jpg', 55.00, 'A02', '布恩迪亚家族七代人的传奇，魔幻现实主义代表作。', '马孔多小镇的兴衰与布恩迪亚家族的命运交织，现实与神话在同一叙事中并存。作品以循环的时间结构呈现孤独的宿命，也映照拉丁美洲的历史。', 0, 1620, '2026-10-01 10:05:00'),
(10, '平凡的世界', '路遥', '北京十月文艺出版社', 2017, '文学', '9787530216781', '/images/exhibits/deng_exhibit_03.jpg', 108.00, 'A03', '描写改革开放年代普通人的奋斗与尊严。', '小说以孙少安、孙少平兄弟为主线，展现农村与城市之间的流动与选择。劳动、爱情与理想在时代变迁中彼此碰撞，构成一代人的精神底色。', 0, 1740, '2026-10-01 10:10:00'),
(2, '人类简史', '尤瓦尔·赫拉利', '中信出版社', 2017, '历史', '9787508660752', '/images/exhibits/deng_exhibit_04.jpg', 68.00, 'B01', '从认知革命到科技革命，重述人类历史脉络。', '作者以宏阔视角串联认知革命、农业革命与科学革命，讨论虚构故事如何促成大规模协作，也追问技术进步是否真正带来幸福。', 1, 2080, '2026-10-01 10:15:00'),
(15, '万历十五年', '黄仁宇', '中华书局', 2006, '历史', '9787101052039', '/images/exhibits/deng_exhibit_05.jpg', 42.00, 'B02', '以 1587 年为切口，剖析明代政治制度困境。', '全书以看似平淡的一年为入口，通过万历皇帝、张居正、海瑞等人物，揭示制度运作中的结构性问题，开创了“大历史”叙述方式。', 0, 1360, '2026-10-01 10:20:00'),
(18, '时间简史', '史蒂芬·霍金', '湖南科学技术出版社', 2010, '科学', '9787535732309', '/images/exhibits/deng_exhibit_06.jpg', 45.00, 'B03', '面向大众讲解宇宙起源、黑洞与时间箭头。', '霍金用通俗语言解释大爆炸、黑洞与量子引力，尽量避免公式，让读者理解现代宇宙学的基本图景。', 0, 1520, '2026-10-01 10:25:00'),
(20, '艺术的故事', '贡布里希', '广西美术出版社', 2008, '艺术', '9787807463726', '/images/exhibits/deng_exhibit_07.jpg', 280.00, 'C01', '从洞穴壁画到现代艺术的艺术史入门经典。', '作者以清晰的时间线索串联西方艺术发展，强调观看方式的变迁。书中大量图版与简明解说，使艺术史成为可以被普通读者亲近的叙事。', 1, 1980, '2026-10-01 10:30:00'),
(3, '设计中的设计', '原研哉', '山东人民出版社', 2006, '设计', '9787209040372', '/images/exhibits/deng_exhibit_08.jpg', 48.00, 'C02', '从日常事物出发，讨论设计的本质与留白。', '原研哉以无印良品等案例说明“再设计”的思路，强调设计不是制造新奇，而是让熟悉的事物重新被感知。', 0, 1440, '2026-10-01 10:35:00'),
(18, '深入理解计算机系统', 'Randal E. Bryant', '机械工业出版社', 2016, '科学', '9787111544937', '/images/exhibits/deng_exhibit_09.jpg', 139.00, 'C03', '从程序员视角贯通硬件与软件的经典教材。', '本书从数据表示、汇编语言讲到内存层次与并发，帮助读者建立程序在机器上如何运行的完整认识。', 0, 1180, '2026-10-01 10:40:00'),
(18, '算法导论', 'Thomas H. Cormen', '机械工业出版社', 2013, '科学', '9787111407010', '/images/exhibits/deng_exhibit_10.jpg', 128.00, 'C04', '系统讲解排序、图论与算法复杂度分析。', '作为算法课程的经典教材，本书以严谨的证明与伪代码讲解算法设计方法，覆盖分治、动态规划与图算法等核心内容。', 0, 1060, '2026-10-01 10:45:00'),
(8, '中国哲学简史', '冯友兰', '北京大学出版社', 2013, '人文', '9787301228258', '/images/exhibits/deng_exhibit_11.jpg', 48.00, 'D01', '以简驭繁梳理中国哲学脉络。', '作者用简明篇幅介绍先秦诸子到近现代思想的发展，突出各家问题意识与相互关系，是理解中国思想的入门读物。', 0, 980, '2026-10-01 10:50:00'),
(17, '乡土中国', '费孝通', '北京大学出版社', 2012, '人文', '9787301174821', '/images/exhibits/deng_exhibit_12.jpg', 39.00, 'D02', '以田野经验解释中国基层社会结构。', '费孝通提出差序格局、礼治秩序等概念，用平实语言分析乡土社会的运行逻辑，至今仍是理解中国社会的重要参照。', 1, 1320, '2026-10-01 10:55:00'),
(2, '置身事内', '兰小欢', '上海人民出版社', 2021, '人文', '9787208171336', '/images/exhibits/deng_exhibit_13.jpg', 65.00, 'D03', '从地方政府视角理解中国经济运行。', '本书以地方政府投融资为主线，解释土地财政、产业政策与区域竞争，帮助读者建立理解宏观经济的现实框架。', 0, 1230, '2026-10-01 11:00:00'),
(6, '枪炮、病菌与钢铁', '贾雷德·戴蒙德', '上海译文出版社', 2016, '历史', '9787532772339', '/images/exhibits/deng_exhibit_14.jpg', 78.00, 'D04', '从地理与生态解释文明发展的差异。', '作者以跨学科证据讨论不同大陆的发展差异，强调环境条件对技术、病菌与社会组织的影响，提供了理解全球史的独特视角。', 0, 890, '2026-10-01 11:05:00'),
(14, '月亮与六便士', '毛姆', '上海译文出版社', 2018, '文学', '9787532777884', '/images/exhibits/deng_exhibit_15.jpg', 45.00, 'E01', '关于理想、选择与代价的经典小说。', '小说以画家高更为原型，讲述一个人抛下安稳生活追寻绘画理想的故事，讨论天才、道德与世俗生活之间的张力。', 0, 1150, '2026-10-01 11:10:00'),
(1, '小王子', '圣埃克苏佩里', '人民文学出版社', 2018, '童书', '9787020138913', '/images/exhibits/deng_exhibit_16.jpg', 32.00, 'E02', '写给大人的童话，关于爱与责任。', '小王子离开自己的星球访问不同星球，遇见形形色色的成年人。故事以孩子的目光审视成人世界，留下关于驯养与责任的温柔提醒。', 1, 1760, '2026-10-01 11:15:00'),
(12, '夏洛的网', 'E.B.怀特', '上海译文出版社', 2014, '童书', '9787532768622', '/images/exhibits/deng_exhibit_17.jpg', 35.00, 'E03', '关于友谊与承诺的儿童文学经典。', '小猪威尔伯与蜘蛛夏洛的友谊改变了命运。夏洛用网上的文字拯救朋友，也让孩子理解承诺、牺牲与告别的含义。', 0, 760, '2026-10-01 11:20:00'),
(1, '窗边的小豆豆', '黑柳彻子', '南海出版公司', 2018, '童书', '9787544288590', '/images/exhibits/deng_exhibit_18.jpg', 42.00, 'E04', '记录巴学园里的童年与教育理想。', '作者回忆在巴学园的学习经历，小林校长的尊重与耐心让被退学的小豆豆重新被看见。书中呈现了一种理想的教育姿态。', 0, 840, '2026-10-01 11:25:00'),
(19, '昆虫记', '法布尔', '人民文学出版社', 2010, '科学', '9787020079391', '/images/exhibits/deng_exhibit_19.jpg', 58.00, 'F01', '以文学笔法记录昆虫世界的观察笔记。', '法布尔用数十年观察昆虫生活，将严谨记录与文学描写结合，让读者在细节中感受自然世界的秩序与奇妙。', 0, 690, '2026-10-01 11:30:00'),
(6, '美的历程', '李泽厚', '生活·读书·新知三联书店', 2009, '艺术', '9787108030122', '/images/exhibits/deng_exhibit_20.jpg', 56.00, 'F02', '从远古图腾到明清文艺的美学巡礼。', '本书以简明线索梳理中国审美意识的历史演变，结合青铜、诗词、绘画与小说，呈现不同时代的美的形态。', 1, 1010, '2026-10-01 11:35:00');

-- ----------------------------
-- 表 4：deng_favorite 收藏
-- ----------------------------
CREATE TABLE `deng_favorite` (
  `deng_id` INT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '收藏主键',
  `deng_user_id` INT UNSIGNED NOT NULL COMMENT '用户',
  `deng_exhibit_id` INT UNSIGNED NOT NULL COMMENT '展品',
  `deng_created_at` DATETIME NOT NULL COMMENT '收藏时间',
  PRIMARY KEY (`deng_id`),
  UNIQUE KEY `deng_uniq_favorite` (`deng_user_id`, `deng_exhibit_id`),
  KEY `deng_idx_favorite_exhibit` (`deng_exhibit_id`),
  CONSTRAINT `deng_fk_favorite_user` FOREIGN KEY (`deng_user_id`) REFERENCES `deng_user` (`deng_id`) ON DELETE CASCADE,
  CONSTRAINT `deng_fk_favorite_exhibit` FOREIGN KEY (`deng_exhibit_id`) REFERENCES `deng_exhibit` (`deng_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='收藏表';

INSERT INTO `deng_favorite` (`deng_user_id`, `deng_exhibit_id`, `deng_created_at`) VALUES
(2, 1, '2026-11-25 09:12:00'), (2, 4, '2026-11-26 10:25:00'),
(3, 2, '2026-11-25 20:44:00'), (3, 16, '2026-11-27 21:10:00'),
(4, 3, '2026-11-26 14:30:00'), (4, 7, '2026-11-28 15:05:00'),
(5, 16, '2026-11-27 16:20:00'), (5, 18, '2026-11-29 10:15:00'),
(6, 5, '2026-11-28 09:35:00'), (6, 20, '2026-11-30 11:40:00'),
(7, 9, '2026-11-28 19:05:00'), (8, 12, '2026-11-29 12:50:00'),
(9, 6, '2026-11-30 08:25:00'), (10, 15, '2026-11-30 16:35:00'),
(11, 11, '2026-12-01 13:15:00'), (12, 8, '2026-12-01 15:20:00'),
(13, 7, '2026-12-02 10:05:00'), (14, 1, '2026-12-02 17:45:00'),
(15, 19, '2026-12-02 20:30:00'), (2, 20, '2026-12-03 09:05:00');

-- ----------------------------
-- 表 5：deng_history 浏览足迹
-- ----------------------------
CREATE TABLE `deng_history` (
  `deng_id` INT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '足迹主键',
  `deng_user_id` INT UNSIGNED NOT NULL COMMENT '用户',
  `deng_exhibit_id` INT UNSIGNED NOT NULL COMMENT '展品',
  `deng_viewed_at` DATETIME NOT NULL COMMENT '最近查看时间',
  PRIMARY KEY (`deng_id`),
  UNIQUE KEY `deng_uniq_history` (`deng_user_id`, `deng_exhibit_id`),
  KEY `deng_idx_history_time` (`deng_viewed_at`),
  CONSTRAINT `deng_fk_history_user` FOREIGN KEY (`deng_user_id`) REFERENCES `deng_user` (`deng_id`) ON DELETE CASCADE,
  CONSTRAINT `deng_fk_history_exhibit` FOREIGN KEY (`deng_exhibit_id`) REFERENCES `deng_exhibit` (`deng_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='浏览足迹表';

INSERT INTO `deng_history` (`deng_user_id`, `deng_exhibit_id`, `deng_viewed_at`) VALUES
(2, 1, '2026-11-27 09:10:00'), (2, 3, '2026-11-27 09:18:00'), (2, 4, '2026-11-28 10:05:00'),
(3, 2, '2026-11-27 21:30:00'), (3, 16, '2026-11-28 20:45:00'), (3, 7, '2026-11-30 21:05:00'),
(4, 3, '2026-11-28 14:20:00'), (4, 5, '2026-11-29 15:30:00'),
(5, 16, '2026-11-28 16:10:00'), (5, 17, '2026-11-29 16:25:00'), (5, 18, '2026-11-30 17:00:00'),
(6, 5, '2026-11-29 09:40:00'), (6, 14, '2026-12-01 10:15:00'),
(7, 9, '2026-11-29 19:12:00'), (8, 12, '2026-11-30 12:40:00'),
(9, 6, '2026-12-01 08:35:00'), (10, 15, '2026-12-01 16:50:00'),
(11, 11, '2026-12-02 13:25:00'), (12, 8, '2026-12-02 15:35:00'),
(13, 7, '2026-12-03 10:10:00');

-- ----------------------------
-- 表 6：deng_comment 评论
-- ----------------------------
CREATE TABLE `deng_comment` (
  `deng_id` INT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '评论主键',
  `deng_user_id` INT UNSIGNED NOT NULL COMMENT '用户',
  `deng_exhibit_id` INT UNSIGNED NOT NULL COMMENT '展品',
  `deng_content` VARCHAR(500) NOT NULL COMMENT '评论内容',
  `deng_rating` TINYINT UNSIGNED NOT NULL DEFAULT 5 COMMENT '评分 1-5',
  `deng_status` TINYINT NOT NULL DEFAULT 1 COMMENT '1 通过 0 待审',
  `deng_created_at` DATETIME NOT NULL COMMENT '评论时间',
  PRIMARY KEY (`deng_id`),
  KEY `deng_idx_comment_exhibit` (`deng_exhibit_id`, `deng_status`),
  KEY `deng_idx_comment_user` (`deng_user_id`),
  CONSTRAINT `deng_fk_comment_user` FOREIGN KEY (`deng_user_id`) REFERENCES `deng_user` (`deng_id`) ON DELETE CASCADE,
  CONSTRAINT `deng_fk_comment_exhibit` FOREIGN KEY (`deng_exhibit_id`) REFERENCES `deng_exhibit` (`deng_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='评论表';

INSERT INTO `deng_comment` (`deng_user_id`, `deng_exhibit_id`, `deng_content`, `deng_rating`, `deng_status`, `deng_created_at`) VALUES
(2, 1, '在展位上重新翻了一遍，福贵的一生读起来依然很有分量。', 5, 1, '2026-11-27 09:40:00'),
(3, 2, '魔幻的情节里藏着真实的孤独，适合慢慢读。', 5, 1, '2026-11-27 22:10:00'),
(4, 3, '少平的选择让我想起自己刚毕业那几年，很受触动。', 5, 1, '2026-11-28 15:05:00'),
(5, 16, '带孩子来的，小王子那段关于驯养的解释他听得特别认真。', 5, 1, '2026-11-28 17:20:00'),
(6, 5, '黄仁宇的写法很妙，从一年看一个朝代的结构问题。', 4, 1, '2026-11-29 10:30:00'),
(7, 9, '展位上有本书配了图示，理解内存层次清楚多了。', 4, 1, '2026-11-29 20:15:00'),
(8, 12, '乡土中国里的差序格局，放到今天依然能对上很多现象。', 5, 1, '2026-11-30 13:10:00'),
(9, 6, '在展馆安静地读了几页，突然理解了时间箭头的意思。', 5, 1, '2026-12-01 09:20:00'),
(10, 15, '展位布置很有氛围，配合书里的句子看更有感觉。', 4, 1, '2026-12-01 17:15:00'),
(11, 11, '中国哲学简史适合作为入门，语言不绕。', 4, 1, '2026-12-02 13:50:00'),
(12, 8, '原研哉讲的留白，在现场的展陈设计里也能看到。', 5, 1, '2026-12-02 16:05:00'),
(13, 7, '图版印刷质量很好，值得在现场慢慢看。', 5, 1, '2026-12-03 10:40:00'),
(2, 4, '人类简史的观点不一定都认同，但确实打开了思路。', 4, 1, '2026-11-28 10:40:00'),
(3, 7, '艺术的故事适合按章节顺序看，脉络很清楚。', 5, 1, '2026-11-30 21:40:00'),
(4, 5, '万历十五年读完再回头看展签，信息量更足。', 4, 1, '2026-11-29 16:00:00'),
(5, 18, '陪孩子读了窗边的小豆豆，巴学园的教育方式很打动人。', 5, 1, '2026-11-30 17:30:00'),
(14, 1, '现场有读者在分享读后感，氛围很好。', 5, 1, '2026-12-03 09:30:00'),
(15, 19, '昆虫记的插图版本很适合小朋友，展位上有样书。', 4, 1, '2026-12-03 11:10:00'),
(16, 3, '这条评论故意留作待审核状态，用于后台审核演示。', 5, 0, '2026-12-03 11:40:00'),
(17, 10, '待审核评论示例：算法导论展位旁的讲解很专业。', 4, 0, '2026-12-03 12:05:00');

```


## 2026-12-03 17:30 图片路径改为相对路径（适配 GitHub Pages 子路径）

```sql
-- 姓名：邓嘉毅 | 学号：24001010907
-- 时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash
-- 说明：GitHub Pages 站点位于仓库子路径 /dengjiayi_24001010907/，根绝对路径 /images/ 会 404，
--       统一改为相对路径 images/（前端 HTML/JS 与后端默认头像、默认封面同步调整）。
USE `deng_library`;
UPDATE `deng_user`       SET `deng_avatar` = REPLACE(`deng_avatar`, '/images/', 'images/');
UPDATE `deng_exhibition` SET `deng_cover`  = REPLACE(`deng_cover`,  '/images/', 'images/');
UPDATE `deng_exhibit`    SET `deng_cover`  = REPLACE(`deng_cover`,  '/images/', 'images/');

-- 执行结果校验
-- SELECT `deng_avatar` FROM `deng_user`       LIMIT 1;  -- images/avatars/deng_avatar_01.jpg
-- SELECT `deng_cover`  FROM `deng_exhibition` LIMIT 1;  -- images/exhibitions/deng_exhibition_01.jpg
-- SELECT `deng_cover`  FROM `deng_exhibit`    LIMIT 1;  -- images/exhibits/deng_exhibit_01.jpg
```