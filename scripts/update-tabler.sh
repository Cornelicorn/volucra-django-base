#!/usr/bin/env bash
# Replaces the files of Tabler and Tabler Icons in src/tabler_ui/static/tabler_ui/dist with those of the npm packages
# and updates their versions in the README.
#
#   scripts/update-tabler.sh [CORE_VERSION [ICONS_VERSION]]
#
# The versions of @tabler/core and @tabler/icons-webfont default to the latest ones on npm. Needs npm. Works with the
# BSD tools of macOS and the GNU tools of Linux.
set -euo pipefail

cd "$(dirname "$0")/.."
dist=src/tabler_ui/static/tabler_ui/dist
core_version="${1:-$(npm view @tabler/core version)}"
icons_version="${2:-$(npm view @tabler/icons-webfont version)}"

tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

# Unpacks an npm package into $tmp/<directory>, without running any of its scripts
unpack()
{
    local package=$1
    local directory=$2
    local tarball
    tarball="$(npm pack --loglevel=error --ignore-scripts --pack-destination "$tmp" "$package")"
    mkdir "${tmp}/${directory}"
    tar --extract --gzip --file "${tmp}/${tarball}" --directory "${tmp}/${directory}" --strip-components=1
}

echo "@tabler/core ${core_version}, @tabler/icons-webfont ${icons_version}"
unpack "@tabler/core@${core_version}" core
unpack "@tabler/icons-webfont@${icons_version}" icons

for file in tabler.min.css tabler-themes.min.css
do
    cp "${tmp}/core/dist/css/${file}" "${tmp}/core/dist/css/${file}.map" "${dist}/css/"
done
cp "${tmp}/core/dist/js/tabler.min.js" "${tmp}/core/dist/js/tabler.min.js.map" "${dist}/js/"

# Only the fonts the stylesheet references, the package also has those of the other stylesheets
cp "${tmp}/icons/dist/tabler-icons.min.css" "${dist}/tabler-icons/"
rm -f "${dist}"/tabler-icons/fonts/*
grep --only-matching --extended-regexp 'fonts/[A-Za-z0-9._-]+' "${dist}/tabler-icons/tabler-icons.min.css" |
    sort --unique >"${tmp}/fonts"
while read -r font
do
    cp "${tmp}/icons/dist/${font}" "${dist}/tabler-icons/fonts/"
done <"${tmp}/fonts"

# Through a temporary file, as sed -i differs between macOS and Linux
sed -E "s/\`@tabler\/core\` [0-9.]+ and \`@tabler\/icons-webfont\` [0-9.]+:/\`@tabler\/core\` ${core_version} and \`@tabler\/icons-webfont\` ${icons_version}:/" README.md >"${tmp}/README.md"
cp "${tmp}/README.md" README.md
if ! grep --quiet "\`@tabler/core\` ${core_version} and \`@tabler/icons-webfont\` ${icons_version}:" README.md
then
    echo "The versions in README.md weren't found, update them by hand" >&2
    exit 1
fi
