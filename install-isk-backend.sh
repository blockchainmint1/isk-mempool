#!/usr/bin/env bash
# Pure copy/paste installer for the ISK mempool backend.
# Run this inside the AWS Instance Connect terminal as a user that can sudo.
# It recreates /opt/isk-stack from the embedded base64 tarball, then bootstraps
# Docker, TLS, and the indexer/mempool stack.

set -euo pipefail

# ---------- 1. Reconstruct the stack from the embedded tarball ----------
if [[ -f /opt/isk-stack/docker-compose.yml ]]; then
  echo "==> /opt/isk-stack already present; skipping extraction."
else
  echo "==> Reconstructing /opt/isk-stack from embedded tarball ..."
  sudo mkdir -p /opt/isk-stack
  base64 -d <<'B64' | sudo tar -xzf - -C /opt
__BASE64_TARBALL__
B64
  sudo chown -R "$(whoami):$(whoami)" /opt/isk-stack
  echo "==> Stack extracted."
fi

cd /opt/isk-stack

# ---------- 2. Create .env if missing ----------
if [[ ! -f .env ]]; then
  echo "==> Creating .env from template."
  cp .env.example .env
  cat <<'EOF'

--------------------------------------------------------------------------------
ACTION REQUIRED: edit /opt/isk-stack/.env before re-running this script.

At minimum set:
  DOMAIN                (e.g. api.mempool.iskandercoin.com)
  LETSENCRYPT_EMAIL
  RPC_USER / RPC_PASSWORD / RPC_PORT   (must match iskandercoind on this host)
  MYSQL_ROOT_PASSWORD / MYSQL_USER / MYSQL_PASSWORD

The host iskandercoind must already be running and its RPC must accept
connections from the Docker bridge (172.17.0.0/16). In iskandercoin.conf:
  rpcbind=0.0.0.0
  rpcallowip=172.17.0.0/16
  rpcallowip=127.0.0.1
--------------------------------------------------------------------------------

EOF
  exit 0
fi

# ---------- 3. Verify host node RPC ----------
# shellcheck disable=SC1091
source .env

echo "==> Checking iskandercoind RPC on 127.0.0.1:${RPC_PORT} ..."
if ! curl -fsS --user "${RPC_USER}:${RPC_PASSWORD}" \
     --data-binary '{"jsonrpc":"1.0","id":"boot","method":"getblockchaininfo","params":[]}' \
     -H 'content-type: text/plain;' "http://127.0.0.1:${RPC_PORT}/" >/dev/null; then
  echo "!! Could not reach iskandercoind RPC at 127.0.0.1:${RPC_PORT}."
  echo "   Make sure the node is running and reachable from the host."
  echo "   Required iskandercoin.conf settings:"
  echo "     rpcbind=0.0.0.0"
  echo "     rpcallowip=172.17.0.0/16"
  echo "     rpcallowip=127.0.0.1"
  exit 1
fi
echo "    RPC OK"

# ---------- 4. Bootstrap host (Docker, firewall, TLS) ----------
echo "==> Running bootstrap ..."
sudo ./scripts/bootstrap.sh

# ---------- 5. Start the stack ----------
echo "==> Starting services ..."
sudo docker compose up -d --build

# ---------- 6. Wait for sync ----------
echo "==> Waiting for node + indexer + mempool backend ..."
./scripts/wait-for-sync.sh

echo
echo "All green. Public API endpoints:"
echo "  https://${DOMAIN}/api/v1/blocks/tip/height"
echo "  https://${DOMAIN}/api/address/_status"
echo "  https://${DOMAIN}/api/v1/mempool"
echo
echo "Logs:  sudo docker compose logs -f indexer mempool-api nginx"
