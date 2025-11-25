#!/bin/sh
set -e

echo "Installing dependencies..."
npm install --legacy-peer-deps

echo "Starting Next.js development server..."
exec npm run dev
