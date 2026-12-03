/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-11-30 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_init_db.js —— 读取 .env 凭据并执行 sql/deng_exhibition.sql 完成建表与数据写入 */

const fs = require("fs");
const path = require("path");
const mysql = require("mysql2/promise");

require("dotenv").config({ path: path.join(__dirname, ".env") });

async function deng_init() {
  const deng_sql_file = process.argv[2] || "sql/deng_exhibition.sql";
  const deng_sql_path = path.join(__dirname, deng_sql_file);
  const deng_sql = fs.readFileSync(deng_sql_path, "utf8");

  const deng_conn = await mysql.createConnection({
    host: process.env.DB_HOST || "127.0.0.1",
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    multipleStatements: true,
    charset: "utf8mb4",
    allowPublicKeyRetrieval: true
  });

  try {
    await deng_conn.query(deng_sql);
    console.log("[init] 数据库初始化完成：" + (process.env.DB_NAME || "deng_library"));

    const deng_db = process.env.DB_NAME || "deng_library";
    const [deng_rows] = await deng_conn.query(
      "SELECT TABLE_NAME AS deng_table, TABLE_ROWS AS deng_rows FROM information_schema.TABLES WHERE TABLE_SCHEMA = ?",
      [deng_db]
    );
    console.table(deng_rows);
  } catch (deng_err) {
    console.error("[init] 初始化失败：", deng_err.message);
    process.exitCode = 1;
  } finally {
    await deng_conn.end();
  }
}

deng_init();
