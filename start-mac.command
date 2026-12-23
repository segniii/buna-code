#!/bin/bash
cd "$(dirname "$0")"
PORT=8765
echo ""
echo "  Buna Code is running at http://localhost:$PORT"
echo "  Leave this window open while you learn. Press Ctrl+C to stop."
echo ""
( sleep 1; open "http://localhost:$PORT" ) &
python3 -m http.server $PORT
