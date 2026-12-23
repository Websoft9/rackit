#!/usr/bin/env bash
set -euo pipefail

ref="refs/tags/${TAG:?}"
# Annotated tags have a second, peeled ref pointing to the commit.
refs=$(git ls-remote --tags origin "$ref" "$ref^{}")
if [[ -z "$refs" ]]; then
  if [[ ${1:-} == --create ]]; then
    git push origin "${GITHUB_SHA:?}:$ref"
  fi
  exit 0
fi

commit=$(awk -v ref="$ref" '$2 == ref {tag=$1} $2 == ref "^{}" {peeled=$1} END {print peeled ? peeled : tag}' <<< "$refs")
if [[ "$commit" != "${GITHUB_SHA:?}" ]]; then
  echo "::error::Tag $TAG points to $commit. Choose a different version for $GITHUB_SHA."
  exit 1
fi
