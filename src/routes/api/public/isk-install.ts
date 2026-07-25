import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/public/isk-install")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const origin = new URL(request.url).origin;
        const script = `#!/usr/bin/env bash
# ISK mempool backend installer. Downloads the stack and brings it up.
set -euo pipefail

STACK_URL="${origin}/api/public/isk-stack-targz"

if [[ -f /opt/isk-stack/docker-compose.yml ]]; then
  echo "==> /opt/isk-stack already present; skipping download."
else
  echo "==> Downloading stack from \${STACK_URL} ..."
  sudo mkdir -p /opt/isk-stack
  TMP_ROOT="\${TMPDIR:-/var/tmp}"
  if [[ ! -d "\${TMP_ROOT}" || ! -w "\${TMP_ROOT}" ]]; then
    TMP_ROOT="/tmp"
  fi
  TMP_TARBALL="\${TMP_ROOT%/}/isk-stack.\$\$.tar.gz"
  rm -f "\${TMP_TARBALL}"
  trap 'rm -f "\${TMP_TARBALL:-}"' EXIT
  curl -fsSL "\${STACK_URL}" -o "\${TMP_TARBALL}"
  sudo tar -xzf "\${TMP_TARBALL}" -C /opt
  sudo chown -R "\$(whoami):\$(whoami)" /opt/isk-stack
  echo "==> Stack extracted to /opt/isk-stack."
fi

cd /opt/isk-stack

if [[ ! -f .env ]]; then
  cp .env.example .env
  echo
  echo "==> Created /opt/isk-stack/.env from the example."
  echo "    Edit it now and set DOMAIN, LETSENCRYPT_EMAIL, RPC_USER, RPC_PASSWORD,"
  echo "    RPC_PORT and the MYSQL_* passwords, then re-run this installer:"
  echo
  echo "      nano /opt/isk-stack/.env"
  echo "      curl -fsSL ${origin}/api/public/isk-install | bash"
  echo
  exit 0
fi

set -a; . ./.env; set +a

echo "==> Checking host iskandercoind RPC on 127.0.0.1:\${RPC_PORT:-15739} ..."
if ! curl -s --max-time 5 --user "\${RPC_USER}:\${RPC_PASSWORD}" \\
  --data-binary '{"jsonrpc":"1.0","id":"chk","method":"getblockcount","params":[]}' \\
  -H 'content-type: text/plain;' "http://127.0.0.1:\${RPC_PORT:-15739}/" | grep -q result; then
  echo "!! Could not reach iskandercoind RPC. Ensure the node is running and iskandercoin.conf has:"
  echo "     rpcbind=0.0.0.0"
  echo "     rpcallowip=127.0.0.1"
  echo "     rpcallowip=172.16.0.0/12"
  exit 1
fi
echo "==> RPC OK."

sudo ./scripts/bootstrap.sh
./scripts/wait-for-sync.sh || true

echo
echo "==> Done. Stack is up at https://\${DOMAIN}/api"
echo "Logs:  cd /opt/isk-stack && sudo docker compose logs -f indexer mempool-api nginx"
`;
        return new Response(script, {
          headers: {
            "content-type": "text/x-shellscript; charset=utf-8",
            "cache-control": "no-store",
          },
        });
      },
    },
  },
});
