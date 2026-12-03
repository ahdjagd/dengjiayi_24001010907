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
