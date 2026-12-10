#!/usr/bin/env bash
# Local PostgreSQL 18 for development and Claude Code sessions (REQ-OPS-010).
# Uses the binaries installed by scripts/setup-dev-env.sh. PostgreSQL refuses
# to run as root, so when invoked as root the server runs as an unprivileged
# user (default: pgdev, created if missing). Synthetic data only — never real
# participant data (playbook §7).
#   scripts/dev-db.sh start | stop | status | url
set -euo pipefail
PG_BIN="${PG_BIN:-/opt/study-core-tools/pg18/bin}"
PG_USER="${PG_USER:-pgdev}"
PORT="${PGPORT_DEV:-55432}"
BASE="${DEV_DB_DIR:-/var/tmp/study-core-pg18}"
DATA="$BASE/data"

as_pg() {
  if [ "$(id -u)" = "0" ]; then
    id "$PG_USER" >/dev/null 2>&1 || useradd -m -s /bin/bash "$PG_USER"
    runuser -u "$PG_USER" -- "$@"
  else
    "$@"
  fi
}

case "${1:-status}" in
  start)
    mkdir -p "$BASE"
    [ "$(id -u)" = "0" ] && { id "$PG_USER" >/dev/null 2>&1 || useradd -m -s /bin/bash "$PG_USER"; chown "$PG_USER" "$BASE"; }
    if [ ! -f "$DATA/PG_VERSION" ]; then
      as_pg "$PG_BIN/initdb" -D "$DATA" -U postgres --auth=trust --encoding=UTF8 --locale=C.UTF-8 >/dev/null
    fi
    as_pg "$PG_BIN/pg_ctl" -D "$DATA" -o "-p $PORT -k $BASE -c listen_addresses=localhost" -l "$BASE/server.log" -w start >/dev/null
    echo "postgresql://postgres@localhost:$PORT/postgres"
    ;;
  stop) as_pg "$PG_BIN/pg_ctl" -D "$DATA" -w stop >/dev/null && echo stopped ;;
  status) as_pg "$PG_BIN/pg_ctl" -D "$DATA" status || true ;;
  url) echo "postgresql://postgres@localhost:$PORT/postgres" ;;
  *) echo "usage: $0 start|stop|status|url" >&2; exit 2 ;;
esac
