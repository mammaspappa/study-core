#!/usr/bin/env bash
# Development / Claude Code session environment (REQ-OPS-010, WP00-T09).
# Installs Node 26 LTS (checksum-verified) and pnpm 11, plus PostgreSQL 18
# binaries from the npm registry (@embedded-postgres/linux-x64), because the
# PGDG apt repository is not reachable from the default cloud environment.
# Idempotent. Installs under $PREFIX (default ~/.local). Prints the PATH line.
set -euo pipefail

NODE_VERSION="${NODE_VERSION:-26.15.0}"
PNPM_VERSION="${PNPM_VERSION:-11.29.0}"
PG_PKG_VERSION="${PG_PKG_VERSION:-18.7.0-beta.19}"   # @embedded-postgres/linux-x64 → PostgreSQL 18.7
PREFIX="${PREFIX:-/opt/study-core-tools}"   # readable by the unprivileged DB user
NODE_DIR="$PREFIX/node26"
PG_DIR="$PREFIX/pg18"

mkdir -p "$NODE_DIR" "$PG_DIR"

if [ ! -x "$NODE_DIR/bin/node" ] || [ "$("$NODE_DIR/bin/node" --version)" != "v$NODE_VERSION" ]; then
  tmp="$(mktemp -d)"
  tarball="node-v$NODE_VERSION-linux-x64.tar.xz"
  curl -fsSL -o "$tmp/$tarball" "https://nodejs.org/dist/v$NODE_VERSION/$tarball"
  curl -fsSL "https://nodejs.org/dist/v$NODE_VERSION/SHASUMS256.txt" | grep " $tarball\$" > "$tmp/sum.txt"
  (cd "$tmp" && sha256sum -c sum.txt)
  rm -rf "${NODE_DIR:?}"/*
  tar -xJf "$tmp/$tarball" -C "$NODE_DIR" --strip-components=1
  rm -rf "$tmp"
fi
export PATH="$NODE_DIR/bin:$PATH"
if [ "$(pnpm --version 2>/dev/null || true)" != "$PNPM_VERSION" ]; then
  npm install -g "pnpm@$PNPM_VERSION" >/dev/null
fi

if [ ! -x "$PG_DIR/bin/postgres" ]; then
  tmp="$(mktemp -d)"
  (cd "$tmp" && npm pack "@embedded-postgres/linux-x64@$PG_PKG_VERSION" >/dev/null && tar -xzf ./*.tgz)
  cp -a "$tmp/package/native/." "$PG_DIR/"
  rm -rf "$tmp"
fi
# The package ships versioned shared libraries plus pg-symlinks.json describing
# the unversioned names its JS installer would create. Create them here.
if [ -f "$PG_DIR/pg-symlinks.json" ]; then
  node -e '
    const fs = require("fs"), path = require("path");
    const dir = process.argv[1];
    for (const { source, target } of JSON.parse(fs.readFileSync(path.join(dir, "pg-symlinks.json"), "utf8"))) {
      const rel = (p) => p.replace(/^native\//, "");   // paths are relative to the package root
      const t = path.join(dir, rel(target));
      if (!fs.existsSync(t)) fs.symlinkSync(path.basename(rel(source)), t);
    }' "$PG_DIR"
fi

echo "node $(node --version), pnpm $(pnpm --version), $("$PG_DIR/bin/postgres" --version)"
echo "export PATH=\"$NODE_DIR/bin:$PG_DIR/bin:\$PATH\""
