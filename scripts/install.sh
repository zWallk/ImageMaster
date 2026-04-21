#!/bin/bash
set -e

echo "=== ImageMaster Setup ==="

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

# Python venv
cd "$ROOT/backend"
echo "Setting up Python environment..."
python3 -m venv venv
source venv/bin/activate
pip install --upgrade pip
pip install -r requirements.txt
echo "✅ Python deps installed"

# Optional: download models
read -p "Download AI models now? (~2GB, takes a few minutes) [y/N] " dl
if [[ "$dl" =~ ^[Yy]$ ]]; then
  python download_models.py
fi

# Node deps
cd "$ROOT/frontend"
echo "Installing Node deps..."
npm install
echo "✅ Node deps installed"

chmod +x "$ROOT/scripts/start.sh"

echo ""
echo "=== Setup complete! ==="
echo "Run: ./scripts/start.sh"
