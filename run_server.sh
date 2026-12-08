#!/usr/bin/env bash
set -euo pipefail
cd -- "$(dirname -- "${BASH_SOURCE[0]}")"

if ! command -v bundle >/dev/null 2>&1; then
  printf '%s\n' 'Ruby and Bundler are required. Install Ruby 3.3 and run: gem install bundler' >&2
  exit 1
fi

bundle check || bundle install
exec bundle exec jekyll serve --host 127.0.0.1 --port 4000 --livereload "$@"
