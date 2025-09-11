#!/bin/bash

set -e

echo "🚀 启动微信小程序本地接口环境（Next.js + ngrok）..."

# 1) 解析并校验 ngrok CLI（优先 Homebrew 安装路径，避免 PATH 差异导致旧版）
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
NGROK_BIN=$(command -v ngrok || true)
if [ -z "$NGROK_BIN" ]; then
  echo "❌ 未找到 ngrok，请先安装：brew install ngrok/ngrok/ngrok 或到 https://ngrok.com 下载并配置 PATH"
  exit 1
fi
echo "🔎 使用 ngrok: $NGROK_BIN ($($NGROK_BIN version 2>/dev/null || echo unknown))"

# 2) 检查 authtoken
find_ngrok_config() {
  if [ -n "$NGROK_CONFIG" ] && [ -f "$NGROK_CONFIG" ]; then echo "$NGROK_CONFIG"; return; fi
  local mac_conf="$HOME/Library/Application Support/ngrok/ngrok.yml"
  local xdg_conf="$XDG_CONFIG_HOME/ngrok/ngrok.yml"
  local def_conf="$HOME/.config/ngrok/ngrok.yml"
  if [ -f "$mac_conf" ]; then echo "$mac_conf"; return; fi
  if [ -n "$XDG_CONFIG_HOME" ] && [ -f "$xdg_conf" ]; then echo "$xdg_conf"; return; fi
  if [ -f "$def_conf" ]; then echo "$def_conf"; return; fi
}

NG_CONF=$(find_ngrok_config)
if [ -z "$NG_CONF" ] || ! grep -q "authtoken:" "$NG_CONF" 2>/dev/null; then
  echo "❌ 未检测到 ngrok authtoken。请先执行：$NGROK_BIN config add-authtoken <你的token>"
  echo "   如果已执行但仍提示，请确认配置文件位置并重试：$NG_CONF"
  exit 1
fi

# 3) 选择可用端口，从 3000 开始递增
find_free_port() {
  local start=${1:-3000}
  local p=$start
  while lsof -iTCP:$p -sTCP:LISTEN -n -P >/dev/null 2>&1; do
    p=$((p+1))
  done
  echo $p
}

BASE_PORT=${PORT:-3000}
PORT_TO_USE=$(find_free_port "$BASE_PORT")
echo "📦 启动 Next.js 开发服务器（端口：$PORT_TO_USE）..."

# 4) 后台启动 Next（强制指定端口），并等待可访问
pnpm exec next dev -p $PORT_TO_USE >/dev/null 2>&1 &
DEV_PID=$!

wait_http_ready() {
  local url="http://127.0.0.1:$1"
  local tries=0
  echo "⏳ 等待 Next.js 就绪..."
  until curl -sSf "$url" >/dev/null 2>&1 || [ $tries -gt 30 ]; do
    sleep 1
    tries=$((tries+1))
  done
}

wait_http_ready "$PORT_TO_USE"

echo "🌐 启动 ngrok 隧道..."
rm -f ngrok.log
$NGROK_BIN http http://localhost:$PORT_TO_USE --log=stdout > ngrok.log 2>&1 &
NGROK_PID=$!

cleanup() {
  echo "\n🛑 停止服务..."
  kill $NGROK_PID >/dev/null 2>&1 || true
  kill $DEV_PID >/dev/null 2>&1 || true
  exit 0
}
trap cleanup INT TERM

# 5) 解析 ngrok 公网地址（仅匹配 ngrok 隧道域名，避免误抓官网链接）
PUBLIC_URL=""
echo "⏳ 等待 ngrok 分配公网地址..."
for i in {1..30}; do
  if [ -f ngrok.log ]; then
    PUBLIC_URL=$(grep -Eo 'https://[a-z0-9.-]+\.(ngrok(-free)?\.app|ngrok\.dev)(/[^[:space:]]*)?' ngrok.log | head -n1 || true)
    if [ -n "$PUBLIC_URL" ]; then
      break
    fi
  fi
  sleep 1
done

if [ -z "$PUBLIC_URL" ]; then
  echo "❌ 未能获取 ngrok 公网地址。请检查：\n  - 是否已执行：ngrok config add-authtoken <token>\n  - 网络是否正常\n  - 查看日志：$(pwd)/ngrok.log"
  cleanup
fi

HOST=${PUBLIC_URL#https://}
echo ""
echo "✅ 就绪：$PUBLIC_URL -> http://localhost:$PORT_TO_USE"
echo "📋 可复制的接口地址(API_BASE)：$PUBLIC_URL"
echo "🔒 小程序合法域名（无协议）：$HOST"
echo "👉 微信开发者工具 > 项目设置 > 开发设置 > 服务器域名：添加 $HOST"
echo "👉 小程序里执行：Taro.setStorageSync('API_BASE', '$PUBLIC_URL')"
echo ""

# 6) 前台等待，保持进程
wait $DEV_PID
cleanup