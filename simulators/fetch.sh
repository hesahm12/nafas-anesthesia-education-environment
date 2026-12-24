#!/usr/bin/env bash
# Download the reviewed third-party simulators at pinned commits. Runs none of their code.
set -euo pipefail
cd "$(dirname "$0")"
get() {
  if [ -e "$2" ]; then echo "$2: already here"; return; fi
  git init -q "$2"
  git -C "$2" remote add origin "https://github.com/$1/$2"
  git -C "$2" fetch -q --depth 1 origin "$3"
  git -C "$2" checkout -q FETCH_HEAD
  echo "$2: $3"
}
get luktinghin simtiva 3dbe036cf86083e189216d8382de476f94dc2ea2
get Gareth-Power Patient-Monitor a6a93a3f82807bc5d5270d6e47bb4a8a7a8f02fe
get fedebarra open-vent-sim f923cc6e0f15c77cbb7d1b146f8130f87e2adcd5
get ManuMerlo AReS-Anesthesia-Response-Simulator 0f0d1f9b600ed99cf024bb0a1901a8b28f901420
