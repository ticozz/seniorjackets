#!/bin/bash

# Start script for Senior Jackets Designer
# This script verifies files and starts the mock API server

echo "========================================="
echo "  Senior Jackets Designer"
echo "  Local Development Server"
echo "========================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Error: Node.js is not installed"
    echo ""
    echo "Please install Node.js from: https://nodejs.org/"
    echo ""
    exit 1
fi

echo "✓ Node.js found: $(node --version)"
echo ""

# Check if config.json exists
if [ ! -f "config.json" ]; then
    echo "❌ Error: config.json not found"
    echo ""
    echo "The color configuration file is missing."
    echo "Please make sure config.json exists in this directory."
    echo ""
    exit 1
fi

echo "✓ config.json found"
echo ""

# Run file verification (optional, comment out if too slow)
if [ -f "verify-files.sh" ]; then
    echo "Running file verification..."
    echo ""
    ./verify-files.sh
    echo ""
fi

# Determine port
PORT=${1:-8000}

echo "Starting mock API server on port $PORT..."
echo ""
echo "API Endpoints:"
echo "  • http://localhost:$PORT/api.php?api=getColors"
echo "  • http://localhost:$PORT/api.php?api=getPatches"
echo "  • http://localhost:$PORT/api.php?api=getArtWorks"
echo ""
echo "========================================="
echo "  Open in browser:"
echo "  http://localhost:$PORT"
echo "========================================="
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

# Start the server
exec node api-server.js $PORT
