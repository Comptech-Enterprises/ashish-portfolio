#!/usr/bin/env bash
# Runs on the Droplet after the latest main has been pulled.
set -euo pipefail

cd "$(dirname "$0")/.."

docker compose up --build -d

for _ in $(seq 1 30); do
  if curl -fsS -o /dev/null http://127.0.0.1:3000/; then
    echo "Deployed $(git log --oneline -1)"
    exit 0
  fi
  sleep 2
done

echo "App did not respond on port 3000" >&2
docker compose logs --tail 50 >&2
exit 1
