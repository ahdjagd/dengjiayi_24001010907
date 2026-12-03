/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-11-30 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_db_controller.js —— 数据库连接测试控制器 */

const path = require("path");
const mysql = require("mysql2/promise");

require("dotenv").config({ path: path.join(__dirname, "..", ".env") });

/* POST /api/db/test 用页面输入的用户名、密码连接 MySQL */
async function deng_test(deng_req, deng_res) {
  const deng_body = deng_req.body || {};
  const deng_user = String(deng_body.user || "").trim();
  const deng_password = String(deng_body.password == null ? "" : deng_body.password);
  const deng_host = String(deng_body.host || "127.0.0.1").trim() || "127.0.0.1";
  const deng_port = Number(deng_body.port) || 3306;
  const deng_database = String(deng_body.database || process.env.DB_NAME || "deng_library").trim();

  if (!deng_user) {
    return deng_res.json({ code: 1, msg: "请输入数据库用户名", data: null });
  }

  let deng_conn = null;
  try {
    deng_conn = await mysql.createConnection({
      host: deng_host,
      port: deng_port,
      user: deng_user,
      password: deng_password,
      charset: "utf8mb4",
      allowPublicKeyRetrieval: true,
      connectTimeout: 6000
    });

    const [deng_version_rows] = await deng_conn.query(
      "SELECT VERSION() AS deng_version, @@character_set_server AS deng_charset"
    );
    const [deng_database_rows] = await deng_conn.query("SHOW DATABASES");
    const deng_databases = deng_database_rows.map(function (deng_row) {
      return deng_row.Database;
    });

    let deng_tables = [];
    if (deng_databases.indexOf(deng_database) > -1) {
      const [deng_table_rows] = await deng_conn.query(
        "SELECT TABLE_NAME AS deng_name, TABLE_ROWS AS deng_rows FROM information_schema.TABLES" +
          " WHERE TABLE_SCHEMA = ? ORDER BY TABLE_NAME",
        [deng_database]
      );
      deng_tables = deng_table_rows.map(function (deng_row) {
        return { name: deng_row.deng_name, rows: Number(deng_row.deng_rows) };
      });
    }

    const deng_data = {
      host: deng_host,
      port: deng_port,
      user: deng_user,
      database: deng_database,
      databaseExists: deng_databases.indexOf(deng_database) > -1,
      version: deng_version_rows[0].deng_version,
      charset: deng_version_rows[0].deng_charset,
      databases: deng_databases,
      tables: deng_tables,
      api: "/api/db/test"
    };

    console.log("[db] 连接成功：" + deng_user + "@" + deng_host + ":" + deng_port + "/" + deng_database);
    deng_res.json({ code: 0, msg: "数据库连接成功", data: deng_data });
  } catch (deng_err) {
    let deng_msg = "数据库连接失败：" + deng_err.message;
    if (deng_err.code === "ER_ACCESS_DENIED_ERROR") {
      deng_msg = "数据库连接失败：用户名或密码错误（" + deng_err.code + "）";
    } else if (deng_err.code === "ECONNREFUSED") {
      deng_msg = "数据库连接失败：无法连接 " + deng_host + ":" + deng_port + "，请确认 MySQL 服务已启动";
    } else if (deng_err.code === "ETIMEDOUT") {
      deng_msg = "数据库连接失败：连接超时，请检查主机地址与端口";
    }
    console.error("[db] 连接失败：" + deng_err.code + " - " + deng_err.message);
    deng_res.json({
      code: 1,
      msg: deng_msg,
      data: {
        host: deng_host,
        port: deng_port,
        user: deng_user,
        errorCode: deng_err.code || "UNKNOWN",
        detail: deng_err.message,
        api: "/api/db/test"
      }
    });
  } finally {
    if (deng_conn) {
      await deng_conn.end().catch(function () {});
    }
  }
}

module.exports = { deng_test };
