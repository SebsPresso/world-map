#!/bin/sh
#======================================
# World Map 部署脚本
# 跑在 Web 服务器上（Gitee Go 主机部署 / 手动都可）
#
# 用法：
#   sh deploy.sh deploy [SRC_DIR]  # 发布到 /data/world-map/dist + reload nginx
#   sh deploy.sh status            # 查看 nginx 状态
#   sh deploy.sh stop              # 停止 nginx（谨慎）
#
# deploy 参数说明：
#   不带 SRC_DIR：从 ~/gitee_go/deploy/*.tar.gz（Gitee Go 下载的制品包）里找网站根目录
#   带 SRC_DIR：  直接发布该目录（须包含 index.html），用于手动部署/验证
#======================================

set -e

APP_DIR="/data/world-map"
DIST_DIR="${APP_DIR}/dist"
ARTIFACT_DIR="$HOME/gitee_go/deploy"
LOG_FILE="${APP_DIR}/logs/deploy.log"

log() {
    mkdir -p "${APP_DIR}/logs"
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] $1" | tee -a "$LOG_FILE"
}

# 在解压后的制品目录里定位网站根目录（包含 index.html 的那层）
# 制品包结构可能是：./ / ./dist / ./.vitepress/dist，逐层尝试
# 注意：不能直接取 find 到的第一个 index.html——子页面（如
# distillation/index.html）可能排在根首页前面。deploy.sh 在制品根
# 仅此一份，以它定位最可靠。
find_webroot() {
    base="$1"
    if [ -f "$base/index.html" ]; then echo "$base"; return 0; fi
    dsh=$(find "$base" -maxdepth 4 -name 'deploy.sh' 2>/dev/null | head -n 1)
    if [ -n "$dsh" ]; then dirname "$dsh"; return 0; fi
    hit=$(find "$base" -maxdepth 4 -name 'index.html' 2>/dev/null | awk '{ print length($0), $0 }' | sort -n | head -n 1 | cut -d' ' -f2-)
    if [ -n "$hit" ]; then dirname "$hit"; return 0; fi
    return 1
}

reload_nginx() {
    if sudo -n systemctl reload nginx 2>/dev/null; then return 0; fi
    if systemctl reload nginx 2>/dev/null; then return 0; fi
    if sudo -n nginx -s reload 2>/dev/null; then return 0; fi
    if nginx -s reload 2>/dev/null; then return 0; fi
    return 1
}

do_deploy() {
    SRC="$1"
    TMP=""
    if [ -z "$SRC" ]; then
        # 情况 A：deploy.sh 是跟着制品一起被解压下来的（脚本所在目录就是网站根目录）
        SCRIPT_DIR=$(dirname "$0")
        if [ -f "$SCRIPT_DIR/index.html" ]; then
            SRC="$SCRIPT_DIR"
        else
            TB=$(ls "$ARTIFACT_DIR"/BUILD_ARTIFACT.tar.gz "$ARTIFACT_DIR"/*.tar.gz 2>/dev/null | head -n 1)
            if [ -z "$TB" ]; then
                log "ERROR: 在 $ARTIFACT_DIR 下没找到制品包（*.tar.gz），且脚本目录 $SCRIPT_DIR 下也没有 index.html"
                exit 1
            fi
            log "制品包: $TB"
            TMP=$(mktemp -d)
            tar xzf "$TB" -C "$TMP"
            SRC=$(find_webroot "$TMP") || { log "ERROR: 制品包里没找到 index.html"; exit 1; }
        fi
    fi
    if [ ! -f "$SRC/index.html" ]; then
        log "ERROR: 源目录 $SRC 下没有 index.html"
        exit 1
    fi

    log "发布 $SRC -> $DIST_DIR"
    mkdir -p "$DIST_DIR"
    if command -v rsync >/dev/null 2>&1; then
        rsync -a --delete "$SRC/" "$DIST_DIR/"
    else
        rm -rf "$DIST_DIR"
        mkdir -p "$DIST_DIR"
        cp -a "$SRC/." "$DIST_DIR/"
    fi

    # 自更新：制品里自带的 deploy.sh 也是最新版，同步为服务器上的稳定副本
    if [ -f "$SRC/deploy.sh" ]; then
        cp -f "$SRC/deploy.sh" "$APP_DIR/deploy.sh"
        chmod +x "$APP_DIR/deploy.sh"
    fi
    if [ -n "$TMP" ]; then rm -rf "$TMP"; fi

    if ! reload_nginx; then
        log "ERROR: nginx reload 失败"
        exit 1
    fi
    log "nginx 已 reload"

    sleep 1
    code=$(curl -s -o /dev/null -w '%{http_code}' --max-time 10 http://localhost/ || true)
    code2=$(curl -s -o /dev/null -w '%{http_code}' --max-time 10 http://localhost/modeling/ || true)
    log "自检: / -> $code, /modeling/ -> $code2"
    if [ "$code" != "200" ]; then
        log "ERROR: 首页自检失败（HTTP $code）"
        exit 1
    fi
    log "部署完成 ✅"
}

do_stop() {
    log "停止 nginx ..."
    sudo -n systemctl stop nginx 2>/dev/null || systemctl stop nginx 2>/dev/null || sudo -n nginx -s stop 2>/dev/null || nginx -s stop 2>/dev/null || true
    log "服务已停止"
}

do_status() {
    if pgrep -x nginx >/dev/null 2>&1; then
        log "nginx 运行中"
        curl -s -o /dev/null -w '本地自检: HTTP %{http_code}\n' --max-time 10 http://localhost/ || true
    else
        log "nginx 未运行"
    fi
}

case "$1" in
    deploy|restart)
        do_deploy "$2"
        ;;
    stop)
        do_stop
        ;;
    status)
        do_status
        ;;
    *)
        echo "用法: $0 {deploy [SRC_DIR]|restart|stop|status}"
        exit 1
        ;;
esac

exit 0
