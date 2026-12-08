#!/bin/sh
# Renders this sample's film on your computer: Shorti's code-film kit, with this folder's film and clock over it.
#   sh make.sh                     the film as it is
#   sh make.sh photo.jpg 8x8x3     with your product as the pieces (width x height x depth of one, in cm)
set -e
photo=${1:+$(cd "$(dirname "$1")" && pwd)/$(basename "$1")}
cd "$(dirname "$0")"
if [ ! -f code-film/kit.py ]; then
  curl -fL -o code-film.tgz 'https://shorti.ai/public/media?character=code-film&r=film.tgz'
  tar xzf code-film.tgz && rm code-film.tgz
fi
cp film.js clock.json code-film/
if [ -n "$photo" ]; then python3 code-film/kit.py cut "$photo" --cm "${2:-8x8x3}"; fi
python3 code-film/kit.py render
echo "film: $(pwd)/code-film/film.mp4"
