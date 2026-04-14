#!/bin/bash
export PATH="/usr/local/bin:$PATH"
cd "$(dirname "$0")"

if [ ! -d "node_modules" ]; then
  echo "Instalando dependencias..."
  npm install
fi

npm run dev
