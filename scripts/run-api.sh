#!/usr/bin/env bash
# Run .NET API with .NET 8 (uses /usr/local/share/dotnet when Homebrew dotnet is v9-only)
set -e
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
API_DIR="$ROOT/ECommerce.Online.API-master/ECommerce.API"

if command -v docker >/dev/null 2>&1; then
  echo "Starting SQL Server + Redis (Docker)..."
  docker compose -f "$ROOT/docker-compose.yml" up -d
  echo "Waiting for SQL Server (up to 60s)..."
  for i in $(seq 1 30); do
    if nc -z localhost 1433 2>/dev/null; then
      echo "SQL Server is up."
      break
    fi
    sleep 2
  done
  export ASPNETCORE_ENVIRONMENT=Docker
else
  echo "Docker not found — using appsettings.Development.json (needs local SQL Server + Redis)."
  export ASPNETCORE_ENVIRONMENT=Development
fi

DOTNET="/usr/local/share/dotnet/dotnet"
if [ ! -x "$DOTNET" ]; then
  DOTNET="dotnet"
fi

echo "Starting API on http://localhost:5141 ..."
cd "$API_DIR"
exec "$DOTNET" run --urls "http://localhost:5141"
