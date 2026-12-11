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
##

## 2026-12-11 展品扩充至 120 本

```sql
-- 2026-12-11 追加：展品（图书）扩充至 120 本，第 21—120 本
INSERT INTO `deng_exhibit`
(`deng_exhibition_id`, `deng_title`, `deng_author`, `deng_publisher`, `deng_publish_year`, `deng_category`, `deng_isbn`, `deng_cover`, `deng_price`, `deng_booth`, `deng_summary`, `deng_detail`, `deng_is_featured`, `deng_view_count`, `deng_created_at`)
VALUES
(5, '围城', '钱钟书', '人民文学出版社', 1991, '文学', '9780000000137', '/images/exhibits/deng_exhibit_21.jpg', 39.00, 'A21', '以幽默笔调写知识分子的婚姻与困境。', '以幽默笔调写知识分子的婚姻与困境。该书在成都天府书展的A21展位展出，现场提供样书翻阅与主题讲解，适合喜欢小说与散文的读者细读。', 1, 260, '2026-10-02 09:00:00'),
(7, '边城', '沈从文', '北京十月文艺出版社', 2017, '文学', '9780000001606', '/images/exhibits/deng_exhibit_22.jpg', 32.00, 'A22', '湘西小城的纯真爱情与人性之美。', '湘西小城的纯真爱情与人性之美。该书在南京文学之都书展的A22展位展出，现场提供样书翻阅与主题讲解，适合喜欢小说与散文的读者细读。', 0, 297, '2026-10-02 09:05:00'),
(10, '骆驼祥子', '老舍', '人民文学出版社', 2017, '文学', '9780000003075', '/images/exhibits/deng_exhibit_23.jpg', 35.00, 'A23', '车夫祥子三起三落的命运悲剧。', '车夫祥子三起三落的命运悲剧。该书在武汉江城读书节的A23展位展出，现场提供样书翻阅与主题讲解，适合喜欢小说与散文的读者细读。', 0, 334, '2026-10-02 09:10:00'),
(14, '呐喊', '鲁迅', '人民文学出版社', 2018, '文学', '9780000004544', '/images/exhibits/deng_exhibit_24.jpg', 30.00, 'A24', '鲁迅短篇小说集，剖开国民性。', '鲁迅短篇小说集，剖开国民性。该书在重庆山城书展的A24展位展出，现场提供样书翻阅与主题讲解，适合喜欢小说与散文的读者细读。', 0, 371, '2026-10-02 09:15:00'),
(17, '白鹿原', '陈忠实', '人民文学出版社', 2017, '文学', '9780000006013', '/images/exhibits/deng_exhibit_25.jpg', 66.00, 'A25', '关中两大家族的百年恩怨史。', '关中两大家族的百年恩怨史。该书在郑州中原书展的A25展位展出，现场提供样书翻阅与主题讲解，适合喜欢小说与散文的读者细读。', 0, 408, '2026-10-02 09:20:00'),
(5, '尘埃落定', '阿来', '人民文学出版社', 2018, '文学', '9780000007482', '/images/exhibits/deng_exhibit_26.jpg', 45.00, 'A26', '土司家族的兴衰与藏地记忆。', '土司家族的兴衰与藏地记忆。该书在成都天府书展的A26展位展出，现场提供样书翻阅与主题讲解，适合喜欢小说与散文的读者细读。', 0, 445, '2026-10-02 09:25:00'),
(7, '繁花', '金宇澄', '上海文艺出版社', 2013, '文学', '9780000008951', '/images/exhibits/deng_exhibit_27.jpg', 68.00, 'A27', '上海弄堂里的市井人生图景。', '上海弄堂里的市井人生图景。该书在南京文学之都书展的A27展位展出，现场提供样书翻阅与主题讲解，适合喜欢小说与散文的读者细读。', 0, 482, '2026-10-02 09:30:00'),
(10, '一句顶一万句', '刘震云', '长江文艺出版社', 2016, '文学', '9780000010420', '/images/exhibits/deng_exhibit_28.jpg', 45.00, 'A28', '写尽中国人的孤独与寻找。', '写尽中国人的孤独与寻找。该书在武汉江城读书节的A28展位展出，现场提供样书翻阅与主题讲解，适合喜欢小说与散文的读者细读。', 0, 519, '2026-10-02 09:35:00'),
(14, '红高粱家族', '莫言', '浙江文艺出版社', 2017, '文学', '9780000011889', '/images/exhibits/deng_exhibit_29.jpg', 45.00, 'A29', '高密东北乡的野性传奇。', '高密东北乡的野性传奇。该书在重庆山城书展的A29展位展出，现场提供样书翻阅与主题讲解，适合喜欢小说与散文的读者细读。', 0, 556, '2026-10-02 09:40:00'),
(17, '许三观卖血记', '余华', '作家出版社', 2012, '文学', '9780000013358', '/images/exhibits/deng_exhibit_30.jpg', 32.00, 'A30', '以卖血写普通人的生存韧性。', '以卖血写普通人的生存韧性。该书在郑州中原书展的A30展位展出，现场提供样书翻阅与主题讲解，适合喜欢小说与散文的读者细读。', 0, 593, '2026-10-02 09:45:00'),
(5, '兄弟', '余华', '作家出版社', 2012, '文学', '9780000014827', '/images/exhibits/deng_exhibit_31.jpg', 45.00, 'A31', '两个兄弟跨越时代的命运对照。', '两个兄弟跨越时代的命运对照。该书在成都天府书展的A31展位展出，现场提供样书翻阅与主题讲解，适合喜欢小说与散文的读者细读。', 0, 630, '2026-10-02 09:50:00'),
(7, '人生', '路遥', '北京十月文艺出版社', 2012, '文学', '9780000016296', '/images/exhibits/deng_exhibit_32.jpg', 32.00, 'A32', '高加林的城乡抉择与理想代价。', '高加林的城乡抉择与理想代价。该书在南京文学之都书展的A32展位展出，现场提供样书翻阅与主题讲解，适合喜欢小说与散文的读者细读。', 0, 667, '2026-10-02 09:55:00'),
(10, '呼兰河传', '萧红', '人民文学出版社', 2018, '文学', '9780000017765', '/images/exhibits/deng_exhibit_33.jpg', 30.00, 'A33', '北方小城的童年记忆与悲凉。', '北方小城的童年记忆与悲凉。该书在武汉江城读书节的A33展位展出，现场提供样书翻阅与主题讲解，适合喜欢小说与散文的读者细读。', 0, 704, '2026-10-02 10:00:00'),
(14, '城南旧事', '林海音', '人民文学出版社', 2015, '文学', '9780000019234', '/images/exhibits/deng_exhibit_34.jpg', 28.00, 'A34', '老北京城南的童年往事。', '老北京城南的童年往事。该书在重庆山城书展的A34展位展出，现场提供样书翻阅与主题讲解，适合喜欢小说与散文的读者细读。', 0, 741, '2026-10-02 10:05:00'),
(17, '挪威的森林', '村上春树', '上海译文出版社', 2018, '文学', '9780000020703', '/images/exhibits/deng_exhibit_35.jpg', 48.00, 'A35', '青春、爱与失去的成长叙事。', '青春、爱与失去的成长叙事。该书在郑州中原书展的A35展位展出，现场提供样书翻阅与主题讲解，适合喜欢小说与散文的读者细读。', 0, 778, '2026-10-02 10:10:00'),
(5, '局外人', '阿尔贝·加缪', '上海译文出版社', 2013, '文学', '9780000022172', '/images/exhibits/deng_exhibit_36.jpg', 35.00, 'A36', '冷漠世界中的荒诞与自由。', '冷漠世界中的荒诞与自由。该书在成都天府书展的A36展位展出，现场提供样书翻阅与主题讲解，适合喜欢小说与散文的读者细读。', 0, 815, '2026-10-02 10:15:00'),
(7, '老人与海', '欧内斯特·海明威', '上海译文出版社', 2014, '文学', '9780000023641', '/images/exhibits/deng_exhibit_37.jpg', 32.00, 'A37', '老渔夫与大鱼的尊严之战。', '老渔夫与大鱼的尊严之战。该书在南京文学之都书展的A37展位展出，现场提供样书翻阅与主题讲解，适合喜欢小说与散文的读者细读。', 0, 852, '2026-10-02 10:20:00'),
(10, '麦田里的守望者', 'J.D.塞林格', '译林出版社', 2018, '文学', '9780000025110', '/images/exhibits/deng_exhibit_38.jpg', 42.00, 'A38', '少年对成人世界的抗拒。', '少年对成人世界的抗拒。该书在武汉江城读书节的A38展位展出，现场提供样书翻阅与主题讲解，适合喜欢小说与散文的读者细读。', 0, 889, '2026-10-02 10:25:00'),
(14, '傲慢与偏见', '简·奥斯汀', '译林出版社', 2018, '文学', '9780000026579', '/images/exhibits/deng_exhibit_39.jpg', 45.00, 'A39', '爱情与阶层偏见的经典喜剧。', '爱情与阶层偏见的经典喜剧。该书在重庆山城书展的A39展位展出，现场提供样书翻阅与主题讲解，适合喜欢小说与散文的读者细读。', 0, 926, '2026-10-02 10:30:00'),
(17, '呼啸山庄', '艾米莉·勃朗特', '译林出版社', 2017, '文学', '9780000028048', '/images/exhibits/deng_exhibit_40.jpg', 38.00, 'A40', '荒原上的爱与复仇的暴烈史诗。', '荒原上的爱与复仇的暴烈史诗。该书在郑州中原书展的A40展位展出，现场提供样书翻阅与主题讲解，适合喜欢小说与散文的读者细读。', 0, 963, '2026-10-02 10:35:00'),
(5, '悲惨世界', '维克多·雨果', '人民文学出版社', 2015, '文学', '9780000029517', '/images/exhibits/deng_exhibit_41.jpg', 128.00, 'A41', '苦难中的人道主义与救赎。', '苦难中的人道主义与救赎。该书在成都天府书展的A41展位展出，现场提供样书翻阅与主题讲解，适合喜欢小说与散文的读者细读。', 0, 1000, '2026-10-02 10:40:00'),
(7, '战争与和平', '列夫·托尔斯泰', '人民文学出版社', 2015, '文学', '9780000030986', '/images/exhibits/deng_exhibit_42.jpg', 118.00, 'A42', '拿破仑战争中的家族与历史。', '拿破仑战争中的家族与历史。该书在南京文学之都书展的A42展位展出，现场提供样书翻阅与主题讲解，适合喜欢小说与散文的读者细读。', 0, 1037, '2026-10-02 10:45:00'),
(10, '卡拉马佐夫兄弟', '陀思妥耶夫斯基', '上海译文出版社', 2015, '文学', '9780000032455', '/images/exhibits/deng_exhibit_43.jpg', 98.00, 'A43', '关于信仰与罪恶的哲学小说。', '关于信仰与罪恶的哲学小说。该书在武汉江城读书节的A43展位展出，现场提供样书翻阅与主题讲解，适合喜欢小说与散文的读者细读。', 0, 1074, '2026-10-02 10:50:00'),
(14, '安娜·卡列尼娜', '列夫·托尔斯泰', '上海译文出版社', 2014, '文学', '9780000033924', '/images/exhibits/deng_exhibit_44.jpg', 88.00, 'A44', '爱情、婚姻与社会的悲剧。', '爱情、婚姻与社会的悲剧。该书在重庆山城书展的A44展位展出，现场提供样书翻阅与主题讲解，适合喜欢小说与散文的读者细读。', 0, 1111, '2026-10-02 10:55:00'),
(17, '变形记', '弗兰茨·卡夫卡', '上海译文出版社', 2012, '文学', '9780000035393', '/images/exhibits/deng_exhibit_45.jpg', 30.00, 'A45', '人变为甲虫后的荒诞处境。', '人变为甲虫后的荒诞处境。该书在郑州中原书展的A45展位展出，现场提供样书翻阅与主题讲解，适合喜欢小说与散文的读者细读。', 0, 1148, '2026-10-02 11:00:00'),
(2, '史记', '司马迁', '中华书局', 2014, '历史', '9780000036862', '/images/exhibits/deng_exhibit_46.jpg', 98.00, 'B46', '纪传体通史的开山之作。', '纪传体通史的开山之作。该书在北京冬季书展的B46展位展出，现场提供样书翻阅与主题讲解，适合对历史与制度的读者细读。', 1, 1185, '2026-10-02 11:05:00'),
(8, '中国历代政治得失', '钱穆', '生活·读书·新知三联书店', 2012, '历史', '9780000038331', '/images/exhibits/deng_exhibit_47.jpg', 32.00, 'B47', '讲透传统政治制度的演变。', '讲透传统政治制度的演变。该书在西安丝路书香展的B47展位展出，现场提供样书翻阅与主题讲解，适合对历史与制度的读者细读。', 0, 1222, '2026-10-02 11:10:00'),
(13, '明朝那些事儿', '当年明月', '浙江人民出版社', 2017, '历史', '9780000039800', '/images/exhibits/deng_exhibit_48.jpg', 358.00, 'B48', '用通俗笔法讲明朝三百年。', '用通俗笔法讲明朝三百年。该书在天津海河书市的B48展位展出，现场提供样书翻阅与主题讲解，适合对历史与制度的读者细读。', 0, 1259, '2026-10-02 11:15:00'),
(16, '中国大历史', '黄仁宇', '生活·读书·新知三联书店', 2015, '历史', '9780000041269', '/images/exhibits/deng_exhibit_49.jpg', 45.00, 'B49', '以大历史视角看中国社会结构。', '以大历史视角看中国社会结构。该书在昆明春城书市的B49展位展出，现场提供样书翻阅与主题讲解，适合对历史与制度的读者细读。', 0, 1296, '2026-10-02 11:20:00'),
(19, '丝绸之路', '彼得·弗兰科潘', '浙江大学出版社', 2016, '历史', '9780000042738', '/images/exhibits/deng_exhibit_50.jpg', 108.00, 'B50', '从丝路重写世界史。', '从丝路重写世界史。该书在哈尔滨冰城书市的B50展位展出，现场提供样书翻阅与主题讲解，适合对历史与制度的读者细读。', 0, 1333, '2026-10-02 11:25:00'),
(2, '罗马人的故事', '盐野七生', '中信出版社', 2013, '历史', '9780000044207', '/images/exhibits/deng_exhibit_51.jpg', 68.00, 'B51', '罗马兴衰的通俗通史。', '罗马兴衰的通俗通史。该书在北京冬季书展的B51展位展出，现场提供样书翻阅与主题讲解，适合对历史与制度的读者细读。', 0, 1370, '2026-10-02 11:30:00'),
(8, '全球通史', '斯塔夫里阿诺斯', '北京大学出版社', 2006, '历史', '9780000045676', '/images/exhibits/deng_exhibit_52.jpg', 128.00, 'B52', '从史前到当代的世界史总览。', '从史前到当代的世界史总览。该书在西安丝路书香展的B52展位展出，现场提供样书翻阅与主题讲解，适合对历史与制度的读者细读。', 0, 1407, '2026-10-02 11:35:00'),
(13, '显微镜下的大明', '马伯庸', '湖南文艺出版社', 2019, '历史', '9780000047145', '/images/exhibits/deng_exhibit_53.jpg', 52.00, 'B53', '从基层档案看明代社会。', '从基层档案看明代社会。该书在天津海河书市的B53展位展出，现场提供样书翻阅与主题讲解，适合对历史与制度的读者细读。', 0, 1444, '2026-10-02 11:40:00'),
(16, '中国古代建筑史', '梁思成', '百花文艺出版社', 2005, '历史', '9780000048614', '/images/exhibits/deng_exhibit_54.jpg', 98.00, 'B54', '梳理中国建筑的发展脉络。', '梳理中国建筑的发展脉络。该书在昆明春城书市的B54展位展出，现场提供样书翻阅与主题讲解，适合对历史与制度的读者细读。', 0, 281, '2026-10-02 11:45:00'),
(19, '第二次世界大战战史', '李德·哈特', '上海人民出版社', 2015, '历史', '9780000050083', '/images/exhibits/deng_exhibit_55.jpg', 88.00, 'B55', '二战的战略全景记录。', '二战的战略全景记录。该书在哈尔滨冰城书市的B55展位展出，现场提供样书翻阅与主题讲解，适合对历史与制度的读者细读。', 0, 318, '2026-10-02 11:50:00'),
(2, '大清相国', '王跃文', '湖南文艺出版社', 2018, '历史', '9780000051552', '/images/exhibits/deng_exhibit_56.jpg', 56.00, 'B56', '康熙朝官场的权谋与操守。', '康熙朝官场的权谋与操守。该书在北京冬季书展的B56展位展出，现场提供样书翻阅与主题讲解，适合对历史与制度的读者细读。', 0, 355, '2026-10-02 11:55:00'),
(8, '战国策', '刘向', '中华书局', 2012, '历史', '9780000053021', '/images/exhibits/deng_exhibit_57.jpg', 45.00, 'B57', '纵横家言与战国政治智慧。', '纵横家言与战国政治智慧。该书在西安丝路书香展的B57展位展出，现场提供样书翻阅与主题讲解，适合对历史与制度的读者细读。', 0, 392, '2026-10-02 12:00:00'),
(4, '上帝掷骰子吗', '曹天元', '北京联合出版公司', 2013, '科学', '9780000054490', '/images/exhibits/deng_exhibit_58.jpg', 59.00, 'C58', '量子物理史的通俗讲述。', '量子物理史的通俗讲述。该书在杭州西湖书市的C58展位展出，现场提供样书翻阅与主题讲解，适合对科学与技术的读者细读。', 0, 429, '2026-10-02 12:05:00'),
(9, '自私的基因', '理查德·道金斯', '中信出版社', 2019, '科学', '9780000055959', '/images/exhibits/deng_exhibit_59.jpg', 68.00, 'C59', '从基因视角解释生命与行为。', '从基因视角解释生命与行为。该书在广州岭南书香节的C59展位展出，现场提供样书翻阅与主题讲解，适合对科学与技术的读者细读。', 0, 466, '2026-10-02 12:10:00'),
(13, '物种起源', '查尔斯·达尔文', '商务印书馆', 2009, '科学', '9780000057428', '/images/exhibits/deng_exhibit_60.jpg', 58.00, 'C60', '进化论的奠基之作。', '进化论的奠基之作。该书在天津海河书市的C60展位展出，现场提供样书翻阅与主题讲解，适合对科学与技术的读者细读。', 0, 503, '2026-10-02 12:15:00'),
(18, '数学之美', '吴军', '人民邮电出版社', 2020, '科学', '9780000058897', '/images/exhibits/deng_exhibit_61.jpg', 69.00, 'C61', '用故事讲清数学与算法。', '用故事讲清数学与算法。该书在合肥科创书展的C61展位展出，现场提供样书翻阅与主题讲解，适合对科学与技术的读者细读。', 1, 540, '2026-10-02 12:20:00'),
(2, '浪潮之巅', '吴军', '人民邮电出版社', 2019, '科学', '9780000060366', '/images/exhibits/deng_exhibit_62.jpg', 138.00, 'C62', '硅谷科技公司的兴衰史。', '硅谷科技公司的兴衰史。该书在北京冬季书展的C62展位展出，现场提供样书翻阅与主题讲解，适合对科学与技术的读者细读。', 0, 577, '2026-10-02 12:25:00'),
(4, '万物简史', '比尔·布莱森', '接力出版社', 2018, '科学', '9780000061835', '/images/exhibits/deng_exhibit_63.jpg', 88.00, 'C63', '科学史上的人物与发现。', '科学史上的人物与发现。该书在杭州西湖书市的C63展位展出，现场提供样书翻阅与主题讲解，适合对科学与技术的读者细读。', 0, 614, '2026-10-02 12:30:00'),
(9, '从一到无穷大', '乔治·伽莫夫', '科学出版社', 2002, '科学', '9780000063304', '/images/exhibits/deng_exhibit_64.jpg', 58.00, 'C64', '数理世界的入门经典。', '数理世界的入门经典。该书在广州岭南书香节的C64展位展出，现场提供样书翻阅与主题讲解，适合对科学与技术的读者细读。', 0, 651, '2026-10-02 12:35:00'),
(13, '现实不似你所见', '卡洛·罗韦利', '湖南科学技术出版社', 2017, '科学', '9780000064773', '/images/exhibits/deng_exhibit_65.jpg', 49.00, 'C65', '用诗意语言讲量子引力。', '用诗意语言讲量子引力。该书在天津海河书市的C65展位展出，现场提供样书翻阅与主题讲解，适合对科学与技术的读者细读。', 0, 688, '2026-10-02 12:40:00'),
(18, '七堂极简物理课', '卡洛·罗韦利', '湖南科学技术出版社', 2016, '科学', '9780000066242', '/images/exhibits/deng_exhibit_66.jpg', 39.00, 'C66', '七堂课讲现代物理图景。', '七堂课讲现代物理图景。该书在合肥科创书展的C66展位展出，现场提供样书翻阅与主题讲解，适合对科学与技术的读者细读。', 0, 725, '2026-10-02 12:45:00'),
(2, '重构', '马丁·福勒', '人民邮电出版社', 2019, '科学', '9780000067711', '/images/exhibits/deng_exhibit_67.jpg', 99.00, 'C67', '改善既有代码设计的实践指南。', '改善既有代码设计的实践指南。该书在北京冬季书展的C67展位展出，现场提供样书翻阅与主题讲解，适合对科学与技术的读者细读。', 0, 762, '2026-10-02 12:50:00'),
(4, '代码整洁之道', '罗伯特·马丁', '人民邮电出版社', 2020, '科学', '9780000069180', '/images/exhibits/deng_exhibit_68.jpg', 79.00, 'C68', '写出可维护代码的原则。', '写出可维护代码的原则。该书在杭州西湖书市的C68展位展出，现场提供样书翻阅与主题讲解，适合对科学与技术的读者细读。', 0, 799, '2026-10-02 12:55:00'),
(9, '计算机网络', '谢希仁', '电子工业出版社', 2017, '科学', '9780000070649', '/images/exhibits/deng_exhibit_69.jpg', 49.00, 'C69', '网络体系结构与协议的教材。', '网络体系结构与协议的教材。该书在广州岭南书香节的C69展位展出，现场提供样书翻阅与主题讲解，适合对科学与技术的读者细读。', 0, 836, '2026-10-02 13:00:00'),
(20, '局部', '陈丹青', '理想国｜广西师范大学出版社', 2017, '艺术', '9780000072118', '/images/exhibits/deng_exhibit_70.jpg', 68.00, 'D70', '陈丹青谈艺术与观看的随笔。', '陈丹青谈艺术与观看的随笔。该书在三亚海岛书展的D70展位展出，现场提供样书翻阅与主题讲解，适合关注艺术与图像的读者细读。', 0, 873, '2026-10-02 13:05:00'),
(8, '西方美术史', '蒋勋', '湖南美术出版社', 2014, '艺术', '9780000073587', '/images/exhibits/deng_exhibit_71.jpg', 78.00, 'D71', '从希腊到现代的西方艺术。', '从希腊到现代的西方艺术。该书在西安丝路书香展的D71展位展出，现场提供样书翻阅与主题讲解，适合关注艺术与图像的读者细读。', 0, 910, '2026-10-02 13:10:00'),
(11, '梵高手稿', '文森特·梵高', '北京联合出版公司', 2015, '艺术', '9780000075056', '/images/exhibits/deng_exhibit_72.jpg', 128.00, 'D72', '梵高书信与画作手记。', '梵高书信与画作手记。该书在厦门海峡书展的D72展位展出，现场提供样书翻阅与主题讲解，适合关注艺术与图像的读者细读。', 0, 947, '2026-10-02 13:15:00'),
(20, '观看之道', '约翰·伯格', '广西师范大学出版社', 2015, '艺术', '9780000076525', '/images/exhibits/deng_exhibit_73.jpg', 42.00, 'D73', '重新理解图像与权力。', '重新理解图像与权力。该书在三亚海岛书展的D73展位展出，现场提供样书翻阅与主题讲解，适合关注艺术与图像的读者细读。', 0, 984, '2026-10-02 13:20:00'),
(8, '中国美术史', '洪再新', '中国美术学院出版社', 2013, '艺术', '9780000077994', '/images/exhibits/deng_exhibit_74.jpg', 68.00, 'D74', '中国艺术的发展与风格演变。', '中国艺术的发展与风格演变。该书在西安丝路书香展的D74展位展出，现场提供样书翻阅与主题讲解，适合关注艺术与图像的读者细读。', 0, 1021, '2026-10-02 13:25:00'),
(11, '摄影小史', '瓦尔特·本雅明', '广西师范大学出版社', 2018, '艺术', '9780000079463', '/images/exhibits/deng_exhibit_75.jpg', 38.00, 'D75', '讨论摄影与复制时代的艺术。', '讨论摄影与复制时代的艺术。该书在厦门海峡书展的D75展位展出，现场提供样书翻阅与主题讲解，适合关注艺术与图像的读者细读。', 0, 1058, '2026-10-02 13:30:00'),
(20, '建筑：形式、空间和秩序', '程大锦', '天津大学出版社', 2018, '艺术', '9780000080932', '/images/exhibits/deng_exhibit_76.jpg', 98.00, 'D76', '建筑空间设计的入门经典。', '建筑空间设计的入门经典。该书在三亚海岛书展的D76展位展出，现场提供样书翻阅与主题讲解，适合关注艺术与图像的读者细读。', 0, 1095, '2026-10-02 13:35:00'),
(8, '音乐的故事', '保罗·贝克', '江苏人民出版社', 2016, '艺术', '9780000082401', '/images/exhibits/deng_exhibit_77.jpg', 58.00, 'D77', '西方音乐的历史与人物。', '西方音乐的历史与人物。该书在西安丝路书香展的D77展位展出，现场提供样书翻阅与主题讲解，适合关注艺术与图像的读者细读。', 0, 1132, '2026-10-02 13:40:00'),
(3, '写给大家看的设计书', '罗宾·威廉姆斯', '人民邮电出版社', 2017, '设计', '9780000083870', '/images/exhibits/deng_exhibit_78.jpg', 69.00, 'E78', '四原则入门版式设计。', '四原则入门版式设计。该书在深圳设计书展的E78展位展出，现场提供样书翻阅与主题讲解，适合从事视觉与界面的读者细读。', 0, 1169, '2026-10-02 13:45:00'),
(18, '设计心理学', '唐纳德·诺曼', '中信出版社', 2015, '设计', '9780000085339', '/images/exhibits/deng_exhibit_79.jpg', 68.00, 'E79', '从认知角度解释好设计。', '从认知角度解释好设计。该书在合肥科创书展的E79展位展出，现场提供样书翻阅与主题讲解，适合从事视觉与界面的读者细读。', 1, 1206, '2026-10-02 13:50:00'),
(9, '平面设计中的网格系统', '约瑟夫·米勒-布罗克曼', '上海人民美术出版社', 2016, '设计', '9780000086808', '/images/exhibits/deng_exhibit_80.jpg', 78.00, 'E80', '网格与版式的经典教材。', '网格与版式的经典教材。该书在广州岭南书香节的E80展位展出，现场提供样书翻阅与主题讲解，适合从事视觉与界面的读者细读。', 0, 1243, '2026-10-02 13:55:00'),
(3, '字体设计手册', '高桥善丸', '电子工业出版社', 2019, '设计', '9780000088277', '/images/exhibits/deng_exhibit_81.jpg', 89.00, 'E81', '字体结构与排版实践。', '字体结构与排版实践。该书在深圳设计书展的E81展位展出，现场提供样书翻阅与主题讲解，适合从事视觉与界面的读者细读。', 0, 1280, '2026-10-02 14:00:00'),
(18, '无印良品的设计', '原研哉', '广西师范大学出版社', 2014, '设计', '9780000089746', '/images/exhibits/deng_exhibit_82.jpg', 68.00, 'E82', '以品牌案例谈设计观。', '以品牌案例谈设计观。该书在合肥科创书展的E82展位展出，现场提供样书翻阅与主题讲解，适合从事视觉与界面的读者细读。', 0, 1317, '2026-10-02 14:05:00'),
(9, '大学网页设计教程', '张帆', '清华大学出版社', 2020, '设计', '9780000091215', '/images/exhibits/deng_exhibit_83.jpg', 59.00, 'E83', '网页布局与交互设计基础。', '网页布局与交互设计基础。该书在广州岭南书香节的E83展位展出，现场提供样书翻阅与主题讲解，适合从事视觉与界面的读者细读。', 0, 1354, '2026-10-02 14:10:00'),
(3, 'UI 设计法则', '约翰·斯托克', '人民邮电出版社', 2019, '设计', '9780000092684', '/images/exhibits/deng_exhibit_84.jpg', 89.00, 'E84', '界面设计的通用原则。', '界面设计的通用原则。该书在深圳设计书展的E84展位展出，现场提供样书翻阅与主题讲解，适合从事视觉与界面的读者细读。', 0, 1391, '2026-10-02 14:15:00'),
(18, '色彩设计的原理', '城一夫', '上海人民美术出版社', 2017, '设计', '9780000094153', '/images/exhibits/deng_exhibit_85.jpg', 65.00, 'E85', '配色的心理与规律。', '配色的心理与规律。该书在合肥科创书展的E85展位展出，现场提供样书翻阅与主题讲解，适合从事视觉与界面的读者细读。', 0, 1428, '2026-10-02 14:20:00'),
(8, '论语译注', '杨伯峻', '中华书局', 2009, '人文', '9780000095622', '/images/exhibits/deng_exhibit_86.jpg', 39.00, 'F86', '论语全文的白话注释本。', '论语全文的白话注释本。该书在西安丝路书香展的F86展位展出，现场提供样书翻阅与主题讲解，适合关心社会与思想的读者细读。', 0, 265, '2026-10-02 14:25:00'),
(16, '道德经', '老子', '中华书局', 2015, '人文', '9780000097091', '/images/exhibits/deng_exhibit_87.jpg', 25.00, 'F87', '道家思想的经典文本。', '道家思想的经典文本。该书在昆明春城书市的F87展位展出，现场提供样书翻阅与主题讲解，适合关心社会与思想的读者细读。', 0, 302, '2026-10-02 14:30:00'),
(13, '娱乐至死', '尼尔·波兹曼', '中信出版社', 2015, '人文', '9780000098560', '/images/exhibits/deng_exhibit_88.jpg', 42.00, 'F88', '媒介如何塑造公共生活。', '媒介如何塑造公共生活。该书在天津海河书市的F88展位展出，现场提供样书翻阅与主题讲解，适合关心社会与思想的读者细读。', 0, 339, '2026-10-02 14:35:00'),
(2, '社会性动物', '埃利奥特·阿伦森', '华东师范大学出版社', 2014, '人文', '9780000100029', '/images/exhibits/deng_exhibit_89.jpg', 78.00, 'F89', '社会心理学的经典导论。', '社会心理学的经典导论。该书在北京冬季书展的F89展位展出，现场提供样书翻阅与主题讲解，适合关心社会与思想的读者细读。', 0, 376, '2026-10-02 14:40:00'),
(9, '乌合之众', '古斯塔夫·勒庞', '中央编译出版社', 2014, '人文', '9780000101498', '/images/exhibits/deng_exhibit_90.jpg', 32.00, 'F90', '群体心理的早期研究。', '群体心理的早期研究。该书在广州岭南书香节的F90展位展出，现场提供样书翻阅与主题讲解，适合关心社会与思想的读者细读。', 0, 413, '2026-10-02 14:45:00'),
(8, '亲密关系', '罗兰·米勒', '人民邮电出版社', 2015, '人文', '9780000102967', '/images/exhibits/deng_exhibit_91.jpg', 98.00, 'F91', '用研究解释亲密关系。', '用研究解释亲密关系。该书在西安丝路书香展的F91展位展出，现场提供样书翻阅与主题讲解，适合关心社会与思想的读者细读。', 0, 450, '2026-10-02 14:50:00'),
(16, '经济学原理', '格里高利·曼昆', '北京大学出版社', 2015, '人文', '9780000104436', '/images/exhibits/deng_exhibit_92.jpg', 128.00, 'F92', '经济学入门的经典教材。', '经济学入门的经典教材。该书在昆明春城书市的F92展位展出，现场提供样书翻阅与主题讲解，适合关心社会与思想的读者细读。', 0, 487, '2026-10-02 14:55:00'),
(13, '西方哲学史', '伯特兰·罗素', '商务印书馆', 2013, '人文', '9780000105905', '/images/exhibits/deng_exhibit_93.jpg', 98.00, 'F93', '从古希腊到现代的哲学史。', '从古希腊到现代的哲学史。该书在天津海河书市的F93展位展出，现场提供样书翻阅与主题讲解，适合关心社会与思想的读者细读。', 0, 524, '2026-10-02 15:00:00'),
(2, '中国文化的深层结构', '孙隆基', '中信出版社', 2015, '人文', '9780000107374', '/images/exhibits/deng_exhibit_94.jpg', 58.00, 'F94', '剖析中国文化的心理结构。', '剖析中国文化的心理结构。该书在北京冬季书展的F94展位展出，现场提供样书翻阅与主题讲解，适合关心社会与思想的读者细读。', 0, 561, '2026-10-02 15:05:00'),
(9, '人类群星闪耀时', '斯蒂芬·茨威格', '生活·读书·新知三联书店', 2015, '人文', '9780000108843', '/images/exhibits/deng_exhibit_95.jpg', 45.00, 'F95', '历史转折时刻的人物剪影。', '历史转折时刻的人物剪影。该书在广州岭南书香节的F95展位展出，现场提供样书翻阅与主题讲解，适合关心社会与思想的读者细读。', 0, 598, '2026-10-02 15:10:00'),
(8, '思考，快与慢', '丹尼尔·卡尼曼', '中信出版社', 2012, '人文', '9780000110312', '/images/exhibits/deng_exhibit_96.jpg', 69.00, 'F96', '两套思维系统与判断偏差。', '两套思维系统与判断偏差。该书在西安丝路书香展的F96展位展出，现场提供样书翻阅与主题讲解，适合关心社会与思想的读者细读。', 0, 635, '2026-10-02 15:15:00'),
(16, '中国现代文学三十年', '钱理群', '北京大学出版社', 2016, '人文', '9780000111781', '/images/exhibits/deng_exhibit_97.jpg', 58.00, 'F97', '现代文学史的经典教材。', '现代文学史的经典教材。该书在昆明春城书市的F97展位展出，现场提供样书翻阅与主题讲解，适合关心社会与思想的读者细读。', 0, 672, '2026-10-02 15:20:00'),
(12, '安徒生童话', '汉斯·安徒生', '人民文学出版社', 2015, '童书', '9780000113250', '/images/exhibits/deng_exhibit_98.jpg', 45.00, 'G98', '世界童话的经典合集。', '世界童话的经典合集。该书在青岛海洋阅读展的G98展位展出，现场提供样书翻阅与主题讲解，适合亲子共读的读者细读。', 1, 709, '2026-10-02 15:25:00'),
(1, '格林童话', '格林兄弟', '人民文学出版社', 2015, '童书', '9780000114719', '/images/exhibits/deng_exhibit_99.jpg', 42.00, 'G99', '德国民间童话的整理本。', '德国民间童话的整理本。该书在上海国际童书展的G99展位展出，现场提供样书翻阅与主题讲解，适合亲子共读的读者细读。', 0, 746, '2026-10-02 15:30:00'),
(12, '爱的教育', '埃德蒙多·亚米契斯', '人民文学出版社', 2015, '童书', '9780000116188', '/images/exhibits/deng_exhibit_100.jpg', 32.00, 'G100', '以日记体写成长与善意。', '以日记体写成长与善意。该书在青岛海洋阅读展的G100展位展出，现场提供样书翻阅与主题讲解，适合亲子共读的读者细读。', 0, 783, '2026-10-02 15:35:00'),
(1, '木偶奇遇记', '卡洛·科洛迪', '人民文学出版社', 2016, '童书', '9780000117657', '/images/exhibits/deng_exhibit_101.jpg', 28.00, 'G101', '匹诺曹的成长历险。', '匹诺曹的成长历险。该书在上海国际童书展的G101展位展出，现场提供样书翻阅与主题讲解，适合亲子共读的读者细读。', 0, 820, '2026-10-02 15:40:00'),
(12, '绿野仙踪', '莱曼·鲍姆', '人民文学出版社', 2017, '童书', '9780000119126', '/images/exhibits/deng_exhibit_102.jpg', 32.00, 'G102', '多萝西的奇幻归乡之旅。', '多萝西的奇幻归乡之旅。该书在青岛海洋阅读展的G102展位展出，现场提供样书翻阅与主题讲解，适合亲子共读的读者细读。', 0, 857, '2026-10-02 15:45:00'),
(1, '海底两万里', '儒勒·凡尔纳', '人民文学出版社', 2016, '童书', '9780000120595', '/images/exhibits/deng_exhibit_103.jpg', 42.00, 'G103', '鹦鹉螺号的海底探险。', '鹦鹉螺号的海底探险。该书在上海国际童书展的G103展位展出，现场提供样书翻阅与主题讲解，适合亲子共读的读者细读。', 0, 894, '2026-10-02 15:50:00'),
(12, '八十天环游地球', '儒勒·凡尔纳', '译林出版社', 2017, '童书', '9780000122064', '/images/exhibits/deng_exhibit_104.jpg', 36.00, 'G104', '一场环球的限时冒险。', '一场环球的限时冒险。该书在青岛海洋阅读展的G104展位展出，现场提供样书翻阅与主题讲解，适合亲子共读的读者细读。', 0, 931, '2026-10-02 15:55:00'),
(1, '神奇校车', '乔安娜·柯尔', '贵州人民出版社', 2014, '童书', '9780000123533', '/images/exhibits/deng_exhibit_105.jpg', 128.00, 'G105', '把科学知识装进校车旅行。', '把科学知识装进校车旅行。该书在上海国际童书展的G105展位展出，现场提供样书翻阅与主题讲解，适合亲子共读的读者细读。', 0, 968, '2026-10-02 16:00:00'),
(12, '猜猜我有多爱你', '山姆·麦克布雷尼', '明天出版社', 2013, '童书', '9780000125002', '/images/exhibits/deng_exhibit_106.jpg', 35.00, 'G106', '亲子之爱的温柔表达。', '亲子之爱的温柔表达。该书在青岛海洋阅读展的G106展位展出，现场提供样书翻阅与主题讲解，适合亲子共读的读者细读。', 0, 1005, '2026-10-02 16:05:00'),
(1, '不一样的卡梅拉', '克利斯提昂·约里波瓦', '二十一世纪出版社', 2013, '童书', '9780000126471', '/images/exhibits/deng_exhibit_107.jpg', 120.00, 'G107', '小鸡卡梅拉的冒险故事。', '小鸡卡梅拉的冒险故事。该书在上海国际童书展的G107展位展出，现场提供样书翻阅与主题讲解，适合亲子共读的读者细读。', 0, 1042, '2026-10-02 16:10:00'),
(15, '诗经', '佚名', '中华书局', 2015, '古籍', '9780000127940', '/images/exhibits/deng_exhibit_108.jpg', 45.00, 'H108', '中国最早的诗歌总集。', '中国最早的诗歌总集。该书在长沙岳麓书会的H108展位展出，现场提供样书翻阅与主题讲解，适合研读传统典籍的读者细读。', 1, 1079, '2026-10-02 16:15:00'),
(6, '世说新语', '刘义庆', '中华书局', 2014, '古籍', '9780000129409', '/images/exhibits/deng_exhibit_109.jpg', 39.00, 'H109', '魏晋名士的言行笔记。', '魏晋名士的言行笔记。该书在苏州古籍特展的H109展位展出，现场提供样书翻阅与主题讲解，适合研读传统典籍的读者细读。', 0, 1116, '2026-10-02 16:20:00'),
(15, '古文观止', '吴楚材', '中华书局', 2016, '古籍', '9780000130878', '/images/exhibits/deng_exhibit_110.jpg', 58.00, 'H110', '历代散文的经典选本。', '历代散文的经典选本。该书在长沙岳麓书会的H110展位展出，现场提供样书翻阅与主题讲解，适合研读传统典籍的读者细读。', 0, 1153, '2026-10-02 16:25:00'),
(6, '文心雕龙', '刘勰', '中华书局', 2014, '古籍', '9780000132347', '/images/exhibits/deng_exhibit_111.jpg', 42.00, 'H111', '中国古代文论的体系之作。', '中国古代文论的体系之作。该书在苏州古籍特展的H111展位展出，现场提供样书翻阅与主题讲解，适合研读传统典籍的读者细读。', 0, 1190, '2026-10-02 16:30:00'),
(4, '苏东坡传', '林语堂', '湖南文艺出版社', 2018, '传记', '9780000133816', '/images/exhibits/deng_exhibit_112.jpg', 49.00, 'I112', '林语堂笔下的东坡一生。', '林语堂笔下的东坡一生。该书在杭州西湖书市的I112展位展出，现场提供样书翻阅与主题讲解，适合想了解人物生平的读者细读。', 1, 1227, '2026-10-02 16:35:00'),
(9, '史蒂夫·乔布斯传', '沃尔特·艾萨克森', '中信出版社', 2011, '传记', '9780000135285', '/images/exhibits/deng_exhibit_113.jpg', 88.00, 'I113', '苹果创始人的传记与时代。', '苹果创始人的传记与时代。该书在广州岭南书香节的I113展位展出，现场提供样书翻阅与主题讲解，适合想了解人物生平的读者细读。', 0, 1264, '2026-10-02 16:40:00'),
(13, '曾国藩', '唐浩明', '人民文学出版社', 2017, '传记', '9780000136754', '/images/exhibits/deng_exhibit_114.jpg', 128.00, 'I114', '晚清名臣的修身与事功。', '晚清名臣的修身与事功。该书在天津海河书市的I114展位展出，现场提供样书翻阅与主题讲解，适合想了解人物生平的读者细读。', 0, 1301, '2026-10-02 16:45:00'),
(19, '富兰克林自传', '本杰明·富兰克林', '译林出版社', 2015, '传记', '9780000138223', '/images/exhibits/deng_exhibit_115.jpg', 42.00, 'I115', '自我塑造的美国开国者。', '自我塑造的美国开国者。该书在哈尔滨冰城书市的I115展位展出，现场提供样书翻阅与主题讲解，适合想了解人物生平的读者细读。', 0, 1338, '2026-10-02 16:50:00'),
(4, '断舍离', '山下英子', '广西科学技术出版社', 2013, '生活', '9780000139692', '/images/exhibits/deng_exhibit_116.jpg', 39.00, 'J116', '以整理物品重整生活。', '以整理物品重整生活。该书在杭州西湖书市的J116展位展出，现场提供样书翻阅与主题讲解，适合热爱生活美学的读者细读。', 1, 1375, '2026-10-02 16:55:00'),
(11, '中国茶经', '陈宗懋', '上海文化出版社', 2015, '生活', '9780000141161', '/images/exhibits/deng_exhibit_117.jpg', 158.00, 'J117', '中国茶文化的系统读本。', '中国茶文化的系统读本。该书在厦门海峡书展的J117展位展出，现场提供样书翻阅与主题讲解，适合热爱生活美学的读者细读。', 0, 1412, '2026-10-02 17:00:00'),
(20, '一日一花', '川濑敏郎', '湖南人民出版社', 2014, '生活', '9780000142630', '/images/exhibits/deng_exhibit_118.jpg', 88.00, 'J118', '以四季花材练习插花。', '以四季花材练习插花。该书在三亚海岛书展的J118展位展出，现场提供样书翻阅与主题讲解，适合热爱生活美学的读者细读。', 0, 1449, '2026-10-02 17:05:00'),
(16, '家的模样', '叶怡兰', '湖南美术出版社', 2016, '生活', '9780000144099', '/images/exhibits/deng_exhibit_119.jpg', 68.00, 'J119', '关于居住与生活的提案。', '关于居住与生活的提案。该书在昆明春城书市的J119展位展出，现场提供样书翻阅与主题讲解，适合热爱生活美学的读者细读。', 0, 286, '2026-10-02 17:10:00'),
(4, '中国美食地理', '蔡澜', '青岛出版社', 2019, '生活', '9780000145568', '/images/exhibits/deng_exhibit_120.jpg', 58.00, 'J120', '从地理看中国饮食。', '从地理看中国饮食。该书在杭州西湖书市的J120展位展出，现场提供样书翻阅与主题讲解，适合热爱生活美学的读者细读。', 0, 323, '2026-10-02 17:15:00');
```

## 2026-12-11 新增图书书评

```sql
-- 2026-12-11 追加：新增图书的书评（热门书 4 条，其余 1 条）
INSERT INTO `deng_comment` (`deng_user_id`, `deng_exhibit_id`, `deng_content`, `deng_rating`, `deng_status`, `deng_created_at`)
VALUES
(2, 22, '方鸿渐的窘迫与自嘲，放在今天读也不过时。', 4, 1, '2026-10-05 10:00:00'),
(3, 23, '湘西的山水写得很干净，翠翠的等待让人心里发酸。', 5, 1, '2026-10-06 11:07:00'),
(4, 24, '祥子的三次买车，读完像看一个人被时代磨平。', 4, 1, '2026-10-07 12:14:00'),
(5, 25, '每篇都短，但《孔乙己》和《故乡》后劲很大。', 5, 1, '2026-10-08 13:21:00'),
(6, 26, '家族史写得厚重，关中方言的腔调很带感。', 4, 1, '2026-10-09 14:28:00'),
(7, 27, '傻子视角反而看得最清楚，藏地风物很有画面感。', 5, 1, '2026-10-10 15:35:00'),
(8, 28, '沪语腔调读起来慢，但弄堂气息特别足。', 4, 1, '2026-10-11 16:42:00'),
(9, 29, '全书都在找人说话，读完有点沉默。', 5, 1, '2026-10-12 17:49:00'),
(10, 30, '叙事生猛，读完记住了那片高粱地。', 4, 1, '2026-10-13 18:56:00'),
(11, 31, '用玩笑写苦难，越读越想停下来缓一缓。', 5, 1, '2026-10-14 10:03:00'),
(12, 32, '前后两部分反差很大，宋钢的结局意难平。', 4, 1, '2026-10-15 11:10:00'),
(13, 33, '高加林的选择今天看依旧现实。', 5, 1, '2026-10-16 12:17:00'),
(14, 34, '写得清淡，但小团圆媳妇那一段很扎心。', 4, 1, '2026-10-17 13:24:00'),
(15, 35, '英子的视角干净，读完想起自己的童年。', 5, 1, '2026-10-18 14:31:00'),
(16, 36, '绿子和直子，是青春里最难的选择。', 4, 1, '2026-10-19 15:38:00'),
(17, 37, '默尔索的冷静让人不安，也让人清醒。', 5, 1, '2026-10-20 16:45:00'),
(2, 38, '一个人一条鱼，硬气和体面都写在里面了。', 4, 1, '2026-10-21 17:52:00'),
(3, 39, '霍尔顿的牢骚，其实是少年对世界的认真。', 5, 1, '2026-10-22 18:59:00'),
(4, 40, '达西和伊丽莎白的对话依旧好看。', 4, 1, '2026-10-23 10:06:00'),
(5, 41, '荒原和风暴一样的爱，读得心里发紧。', 5, 1, '2026-10-24 11:13:00'),
(6, 42, '冉阿让的一段转变，撑起了整部书的重量。', 4, 1, '2026-10-25 12:20:00'),
(7, 43, '战争场面和家庭生活交替，人物多但都立得住。', 5, 1, '2026-10-26 13:27:00'),
(8, 44, '宗教大法官那一章，值得单独重读。', 4, 1, '2026-10-27 14:34:00'),
(9, 45, '开篇那句各有各的不幸，后面全都对上了。', 5, 1, '2026-10-28 15:41:00'),
(10, 46, '醒来变成甲虫，荒诞里全是现实。', 4, 1, '2026-10-29 16:48:00'),
(11, 47, '本纪、列传一篇篇看下来，人物的语气都在。', 5, 1, '2026-10-30 17:55:00'),
(12, 48, '讲制度讲得很清楚，汉唐宋明清一条线捋顺了。', 4, 1, '2026-10-31 18:02:00'),
(13, 49, '通俗好读，把枯燥的制度讲成了故事。', 5, 1, '2026-11-01 10:09:00'),
(14, 50, '黄仁宇的视角够大，读完对结构问题有数了。', 4, 1, '2026-11-02 11:16:00'),
(15, 51, '换了个中心看世界史，视角很新。', 5, 1, '2026-11-03 12:23:00'),
(16, 52, '细节多，罗马的制度与人物都讲得细。', 4, 1, '2026-11-04 13:30:00'),
(17, 53, '当工具书常翻，时间线很完整。', 5, 1, '2026-11-05 14:37:00'),
(2, 54, '从档案里抠细节，基层社会活了起来。', 4, 1, '2026-11-06 15:44:00'),
(3, 55, '图版清楚，斗拱和梁架终于看明白了。', 5, 1, '2026-11-07 16:51:00'),
(4, 56, '战略层面的复盘，配着地图看更有代入感。', 4, 1, '2026-11-08 17:58:00'),
(5, 57, '官场写得克制，做人做事的分寸都有讲究。', 5, 1, '2026-11-09 18:05:00'),
(6, 58, '纵横家的说话方式，今天看仍然高明。', 4, 1, '2026-11-10 10:12:00'),
(7, 59, '把量子力学史写得像小说，很过瘾。', 5, 1, '2026-11-11 11:19:00'),
(8, 60, '换个基因视角看行为，很多困惑有了新解释。', 4, 1, '2026-11-12 12:26:00'),
(9, 61, '论证慢但扎实，读的是科学的方法。', 5, 1, '2026-11-13 13:33:00'),
(10, 62, '从搜索到翻译，讲清楚了数学怎么起作用。', 4, 1, '2026-11-14 14:40:00'),
(11, 63, '科技公司的兴衰，背后是技术与商业的节奏。', 5, 1, '2026-11-15 15:47:00'),
(12, 64, '科学史写得有趣，适合随手翻。', 4, 1, '2026-11-16 16:54:00'),
(13, 65, '数学和物理的入门经典，插图很有意思。', 5, 1, '2026-11-17 17:01:00'),
(14, 66, '语言很美，量子引力也能读得进去。', 4, 1, '2026-11-18 18:08:00'),
(15, 67, '七章篇幅不大，却把现代物理框架讲清了。', 5, 1, '2026-11-19 10:15:00'),
(16, 68, '小步改进的思路很实用，代码里能立刻用上。', 4, 1, '2026-11-20 11:22:00'),
(17, 69, '命名和函数那几章最有收获。', 5, 1, '2026-11-21 12:29:00'),
(2, 70, '分层讲得清楚，配着抓包看更好懂。', 4, 1, '2026-11-22 13:36:00'),
(3, 71, '陈丹青讲画不讲术语，听着像聊天。', 5, 1, '2026-11-23 14:43:00'),
(4, 72, '按时间线走，配图多，适合系统入门。', 4, 1, '2026-11-24 15:50:00'),
(5, 73, '书信里的梵高比画册里更真实。', 5, 1, '2026-11-25 16:57:00'),
(6, 74, '看完再看广告和照片，眼光会变。', 4, 1, '2026-11-26 17:04:00'),
(7, 75, '脉络清楚，书画和器物都照顾到了。', 5, 1, '2026-11-27 18:11:00'),
(8, 76, '很短但密度大，讲复制时代的图像。', 4, 1, '2026-11-28 10:18:00'),
(9, 77, '图解方式很好，空间关系一看就懂。', 5, 1, '2026-10-05 11:25:00'),
(10, 78, '按时代讲音乐家，适合配着曲子听。', 4, 1, '2026-10-06 12:32:00'),
(11, 79, '对比对齐重复亲密性，四条原则很好用。', 5, 1, '2026-10-07 13:39:00'),
(12, 80, '门把手和开关的例子，讲得又好笑又服气。', 4, 1, '2026-10-08 14:46:00'),
(13, 81, '网格讲得最系统的一本，排版必备。', 5, 1, '2026-10-09 15:53:00'),
(14, 82, '字体结构和排版细节都有实例。', 4, 1, '2026-10-10 16:00:00'),
(15, 83, '留白和克制，看品牌也看态度。', 5, 1, '2026-10-11 17:07:00'),
(16, 84, '结构清晰，适合课程同步看。', 4, 1, '2026-10-12 18:14:00'),
(17, 85, '界面原则列得全，做原型时当检查表用。', 5, 1, '2026-10-13 10:21:00'),
(2, 86, '配色的心理效应讲得明白。', 4, 1, '2026-10-14 11:28:00'),
(3, 87, '注释稳妥，读原文时省了很多查证功夫。', 5, 1, '2026-10-15 12:35:00'),
(4, 88, '篇幅短，一句一句读更有味。', 4, 1, '2026-10-16 13:42:00'),
(5, 89, '讲媒介的那几章，放到现在更贴切。', 5, 1, '2026-10-17 14:49:00'),
(6, 90, '案例多，社会心理学的入门好书。', 4, 1, '2026-10-18 15:56:00'),
(7, 91, '观点锐利，读的时候要带着自己的判断。', 5, 1, '2026-10-19 16:03:00'),
(8, 92, '用研究讲感情，比鸡汤有用得多。', 4, 1, '2026-10-20 17:10:00'),
(9, 93, '十大原理打底，入门够用了。', 5, 1, '2026-10-21 18:17:00'),
(10, 94, '罗素的叙述有个人色彩，但脉络很清楚。', 4, 1, '2026-10-22 10:24:00'),
(11, 95, '观点未必全认同，但问题提得好。', 5, 1, '2026-10-23 11:31:00'),
(12, 96, '十几个历史瞬间，写得像电影。', 4, 1, '2026-10-24 12:38:00'),
(13, 97, '系统一二的区分，看完会留意自己的判断。', 5, 1, '2026-10-25 13:45:00'),
(14, 98, '文学史的骨架，课程复习很好用。', 4, 1, '2026-10-26 14:52:00'),
(15, 99, '长大后重读，才发现里面的苦涩。', 5, 1, '2026-10-27 15:59:00'),
(16, 100, '版本比较原始，比想象中更野。', 4, 1, '2026-10-28 16:06:00'),
(17, 101, '日记体的写法，孩子读着不费力。', 5, 1, '2026-10-29 17:13:00'),
(2, 102, '匹诺曹的教训讲得温和不生硬。', 4, 1, '2026-10-30 18:20:00'),
(3, 103, '想象力足，读完心情很好。', 5, 1, '2026-10-31 10:27:00'),
(4, 104, '海底描写太细了，像跟着鹦鹉螺号走了一趟。', 4, 1, '2026-11-01 11:34:00'),
(5, 105, '节奏紧凑，一路上的地理知识不少。', 5, 1, '2026-11-02 12:41:00'),
(6, 106, '孩子最爱的一套，知识点藏在故事里。', 4, 1, '2026-11-03 13:48:00'),
(7, 107, '睡前读，读到一直到月亮那里就笑了。', 5, 1, '2026-11-04 14:55:00'),
(8, 108, '卡梅拉胆子大，孩子听得停不下来。', 4, 1, '2026-11-05 15:02:00'),
(9, 109, '赋比兴的句子读出声来最好听。', 5, 1, '2026-11-06 16:09:00'),
(10, 110, '短小有趣，魏晋人物的脾气都在里面。', 4, 1, '2026-11-07 17:16:00'),
(11, 111, '选篇经典，当文言文练习册用。', 5, 1, '2026-11-08 18:23:00'),
(12, 112, '文论读得慢，但每段都有分量。', 4, 1, '2026-11-09 10:30:00'),
(13, 113, '林语堂写得有感情，东坡的豁达很治愈。', 5, 1, '2026-11-10 11:37:00'),
(14, 114, '产品与性格一起写，读起来不枯燥。', 4, 1, '2026-11-11 12:44:00'),
(15, 115, '修身与用人的段落，值得做笔记。', 5, 1, '2026-11-12 13:51:00'),
(16, 116, '一个普通人的自我训练，很实用。', 4, 1, '2026-11-13 14:58:00'),
(17, 117, '先清桌面再清心里，动手之后确实轻松。', 5, 1, '2026-11-14 15:05:00'),
(2, 118, '茶类与工艺讲得细，当工具书翻。', 4, 1, '2026-11-15 16:12:00'),
(3, 119, '翻一页看一枝花，心就静下来了。', 5, 1, '2026-11-16 17:19:00'),
(4, 120, '关于家的提案很具体，装修前可以看看。', 4, 1, '2026-11-17 18:26:00'),
(5, 121, '从地理讲吃，各地口味有了来处。', 5, 1, '2026-11-18 10:33:00'),
(5, 22, '展位上有样书，站着读完一章才走。', 3, 1, '2026-10-05 19:00:00'),
(10, 22, '纸张和排版舒服，翻起来很顺手。', 4, 1, '2026-10-08 20:11:00'),
(15, 22, '讲解的老师提到写作背景，收获不小。', 5, 1, '2026-10-11 21:22:00'),
(9, 42, '展位上有样书，站着读完一章才走。', 5, 1, '2026-10-25 19:00:00'),
(14, 42, '纸张和排版舒服，翻起来很顺手。', 3, 1, '2026-10-28 20:11:00'),
(3, 42, '讲解的老师提到写作背景，收获不小。', 4, 1, '2026-10-31 21:22:00'),
(14, 47, '展签的时间线做得清楚，配合书看很直观。', 4, 1, '2026-10-30 19:15:00'),
(3, 47, '现场配了地图和年表，理解起来省力。', 5, 1, '2026-11-02 20:26:00'),
(8, 47, '这类书适合慢慢读，急不得。', 3, 1, '2026-11-05 21:37:00'),
(17, 50, '展签的时间线做得清楚，配合书看很直观。', 4, 1, '2026-11-02 19:24:00'),
(6, 50, '现场配了地图和年表，理解起来省力。', 5, 1, '2026-11-05 20:35:00'),
(11, 50, '这类书适合慢慢读，急不得。', 3, 1, '2026-11-08 21:46:00'),
(5, 54, '展签的时间线做得清楚，配合书看很直观。', 5, 1, '2026-11-06 19:36:00'),
(10, 54, '现场配了地图和年表，理解起来省力。', 3, 1, '2026-11-09 20:47:00'),
(15, 54, '这类书适合慢慢读，急不得。', 4, 1, '2026-11-12 21:58:00'),
(13, 62, '现场有模型演示，比看书更容易理解。', 4, 1, '2026-11-14 19:00:00'),
(2, 62, '概念讲得通俗，非专业也能读下去。', 5, 1, '2026-11-17 20:11:00'),
(7, 62, '适合带着问题来，边看边想。', 3, 1, '2026-11-20 21:22:00'),
(15, 80, '版式和配色都值得参考，拍照记了下来。', 4, 1, '2026-10-05 19:54:00'),
(4, 80, '案例具体，做项目时可以照着试。', 5, 1, '2026-10-08 20:05:00'),
(9, 80, '讲解把设计背后的取舍说清楚了。', 3, 1, '2026-10-11 21:16:00'),
(15, 96, '话题不小，但作者写得很克制。', 5, 1, '2026-10-21 19:42:00'),
(4, 96, '读完会想找人讨论几句。', 3, 1, '2026-10-24 20:53:00'),
(9, 96, '适合放在手边反复翻。', 4, 1, '2026-10-27 21:04:00'),
(2, 99, '孩子自己挑的，抱着不肯放。', 5, 1, '2026-10-24 19:51:00'),
(7, 99, '插图颜色好、字也大，适合亲子共读。', 3, 1, '2026-10-27 20:02:00'),
(12, 99, '读一遍不够，回家还要再讲。', 4, 1, '2026-10-30 21:13:00'),
(12, 109, '注释详细，初学也能读进去。', 3, 1, '2026-11-03 19:21:00'),
(17, 109, '竖排读起来有味道，就是慢一点。', 4, 1, '2026-11-06 20:32:00'),
(6, 109, '现场有影印本对照，很开眼界。', 5, 1, '2026-11-09 21:43:00'),
(16, 113, '人物的选择比情节更有意思。', 4, 1, '2026-11-07 19:33:00'),
(5, 113, '材料扎实，不吹不捧。', 5, 1, '2026-11-10 20:44:00'),
(10, 113, '读完对那个时代多了点理解。', 3, 1, '2026-11-13 21:55:00'),
(4, 117, '看完就想动手试试。', 5, 1, '2026-11-11 19:45:00'),
(9, 117, '书里的图片很治愈。', 3, 1, '2026-11-14 20:56:00'),
(14, 117, '适合周末慢慢翻。', 4, 1, '2026-11-17 21:07:00');
```
