#!/usr/bin/env bash
# Builds public/ads/orbit/orbit.js. three.js and esbuild are only needed here, so they live outside the site's package.json:
#   mkdir -p /tmp/orbit-tools && cd /tmp/orbit-tools && npm init -y && npm i three esbuild
set -e
HERE="$(cd "$(dirname "$0")" && pwd)"; TOOLS="${ORBIT_TOOLS:-/tmp/orbit-tools}"
NODE_PATH="$TOOLS/node_modules" "$TOOLS/node_modules/.bin/esbuild" "$HERE/src/main.js" --bundle --minify --format=iife --target=es2022 --legal-comments=eof --outfile="$HERE/../../../public/ads/orbit/orbit.js"
