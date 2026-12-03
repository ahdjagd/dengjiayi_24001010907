@echo off
rem 姓名：邓嘉毅 | 学号：24001010907
rem 时间：2026-11-30 | 大模型：DeepSeek-V4.1-Flash
rem 启动后台：检查 MySQL 服务、安装依赖、运行 Express（端口 9907）并打开首页

chcp 65001 >nul
title 书境 BOOKSCAPE - 后台服务（端口 9907）
cd /d "%~dp0backend"

echo ==========================================
echo   书境 BOOKSCAPE · 移动端图书展览平台
echo   邓嘉毅 / 24001010907
echo ==========================================

sc query MySQL80 | find "RUNNING" >nul 2>&1
if errorlevel 1 goto START_MYSQL
echo [1/3] MySQL80 服务运行中
goto CHECK_DEPS

:START_MYSQL
echo [1/3] MySQL80 未运行，尝试启动服务...
net start MySQL80 >nul 2>&1
if errorlevel 1 echo       启动失败：请右键以管理员身份运行本脚本

:CHECK_DEPS
if exist node_modules goto RUN_SERVER
echo [2/3] 首次运行，正在安装依赖（cnpm 优先）...
call cnpm i --no-audit --no-fund
if errorlevel 1 call npm i --no-audit --no-fund
goto RUN_SERVER

:RUN_SERVER
echo [2/3] 依赖已就绪
echo [3/3] 启动后台：http://localhost:9907
echo        首页：http://localhost:9907/index.html
echo        接口：http://localhost:9907/api
echo        按 Ctrl+C 可停止服务
start "" http://localhost:9907/index.html
node app.js

echo 后台已退出
pause
