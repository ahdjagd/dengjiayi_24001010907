/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-11-30 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_db.js —— MySQL 连接池配置（凭据来自 backend/.env） */

const path = require("path");
const mysql = require("mysql2/promise");

require("dotenv").config({ path: path.join(__dirname, "..", ".env") });

const deng_db_config = {
  host: process.env.DB_HOST || "127.0.0.1",
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "deng_library",
  charset: "utf8mb4",
  allowPublicKeyRetrieval: true,
  dateStrings: true,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

const deng_pool = mysql.createPool(deng_db_config);

module.exports = { deng_pool, deng_db_config };
