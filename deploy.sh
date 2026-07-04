#!/usr/bin/env bash
# =============================================================================
# Yarn-o-Cide Web App Deployment Script
# Builds the Next.js app and deploys to /var/www/yarn-o-cide-app
# Usage: sudo bash deploy.sh [--skip-build]
# =============================================================================

set -euo pipefail

# ---------------------------------------------------------------------------
# Configuration
# ---------------------------------------------------------------------------
APP_NAME="yarn-o-cide"
DEPLOY_DIR="/var/www/yarn-o-cide-app"
SOURCE_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/website" && pwd)"
PM2_ECOSYSTEM="$DEPLOY_DIR/ecosystem.config.js"
NODE_PORT="${PORT:-3000}"
LOG_FILE="/var/log/${APP_NAME}-deploy.log"

SKIP_BUILD=false
for arg in "$@"; do
  [[ "$arg" == "--skip-build" ]] && SKIP_BUILD=true
done

# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------
log() { echo "[$(date '+%Y-%m-%d %H:%M:%S')] $*" | tee -a "$LOG_FILE"; }
die() { log "ERROR: $*"; exit 1; }

require_cmd() {
  command -v "$1" &>/dev/null || die "'$1' is not installed or not in PATH."
}

require_cmd node
require_cmd npm
require_cmd pm2

# ---------------------------------------------------------------------------
# 1. Build
# ---------------------------------------------------------------------------
if [[ "$SKIP_BUILD" == false ]]; then
  log "=== Installing dependencies ==="
  cd "$SOURCE_DIR"
  npm ci --omit=dev=false   # install all deps (dev needed for build)

  log "=== Building Next.js standalone app ==="
  npm run build
  log "Build complete."
else
  log "Skipping build (--skip-build flag set)."
fi

# ---------------------------------------------------------------------------
# 2. Prepare deploy directory
# ---------------------------------------------------------------------------
log "=== Preparing deploy directory: $DEPLOY_DIR ==="
mkdir -p "$DEPLOY_DIR"
mkdir -p "$DEPLOY_DIR/public"
mkdir -p "$DEPLOY_DIR/data"   # persistent SQLite data directory

# ---------------------------------------------------------------------------
# 3. Copy standalone build artefacts
# ---------------------------------------------------------------------------
log "=== Copying standalone build ==="
cd "$SOURCE_DIR"

# Copy the standalone server
rsync -a --delete \
  ".next/standalone/" \
  "$DEPLOY_DIR/"

# Copy static assets (required by standalone — not bundled automatically)
rsync -a --delete \
  ".next/static/" \
  "$DEPLOY_DIR/.next/static/"

# Copy public assets
rsync -a --delete \
  "public/" \
  "$DEPLOY_DIR/public/"

log "Artefacts copied."

# ---------------------------------------------------------------------------
# 4. Preserve / migrate persistent SQLite database
#    The app writes data.db to process.cwd() — we symlink it to the
#    persistent data directory so it survives re-deployments.
# ---------------------------------------------------------------------------
DB_SYMLINK="$DEPLOY_DIR/data.db"
DB_PERSISTENT="$DEPLOY_DIR/data/data.db"

if [[ -f "$DB_SYMLINK" && ! -L "$DB_SYMLINK" ]]; then
  log "Migrating existing data.db into $DEPLOY_DIR/data/"
  mv "$DB_SYMLINK" "$DB_PERSISTENT"
fi

if [[ ! -L "$DB_SYMLINK" ]]; then
  ln -s "$DB_PERSISTENT" "$DB_SYMLINK"
  log "Created symlink: $DB_SYMLINK -> $DB_PERSISTENT"
fi

# ---------------------------------------------------------------------------
# 5. Write PM2 ecosystem config (idempotent)
# ---------------------------------------------------------------------------
log "=== Writing PM2 ecosystem config ==="
cat > "$PM2_ECOSYSTEM" <<EOF
module.exports = {
  apps: [
    {
      name: "${APP_NAME}",
      script: "server.js",
      cwd: "${DEPLOY_DIR}",
      instances: "max",
      exec_mode: "cluster",
      env: {
        NODE_ENV: "production",
        PORT: ${NODE_PORT},
        HOSTNAME: "0.0.0.0",
      },
      // Restart if memory exceeds 512 MB
      max_memory_restart: "512M",
      // Keep logs tidy
      out_file: "/var/log/${APP_NAME}-out.log",
      error_file: "/var/log/${APP_NAME}-error.log",
      log_date_format: "YYYY-MM-DD HH:mm:ss",
      merge_logs: true,
    },
  ],
};
EOF

# ---------------------------------------------------------------------------
# 6. (Re)start with PM2
# ---------------------------------------------------------------------------
log "=== (Re)starting PM2 process ==="

if pm2 describe "$APP_NAME" &>/dev/null; then
  log "Process '$APP_NAME' exists — reloading (zero-downtime)."
  pm2 reload "$PM2_ECOSYSTEM" --update-env
else
  log "Starting new PM2 process '$APP_NAME'."
  pm2 start "$PM2_ECOSYSTEM"
fi

# Save process list so it survives reboots
pm2 save --force
log "PM2 process list saved."

# ---------------------------------------------------------------------------
# 7. Ensure PM2 starts on system boot (prints instructions if not yet set up)
# ---------------------------------------------------------------------------
if ! systemctl is-enabled pm2-"$USER" &>/dev/null 2>&1; then
  log "=== Setting up PM2 startup hook ==="
  pm2 startup || log "Run the command printed above as root to enable PM2 on boot."
fi

# ---------------------------------------------------------------------------
# 8. Summary
# ---------------------------------------------------------------------------
log "=== Deployment complete ==="
log "App : $APP_NAME"
log "Dir : $DEPLOY_DIR"
log "Port: $NODE_PORT"
log "DB  : $DB_PERSISTENT"
echo ""
pm2 list
