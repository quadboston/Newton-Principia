#!/bin/bash -e

# Backs up the project, with the changes that aren't committed yet, to a zip
# file next to the project's folder. The file is named for the version, the
# folder and an optional name, like 1.1-ver-before-cleanup.zip, and replaces
# an older one of the same name.
#
# Left out: git's own files, and the folders "excluded" and "node_modules" in
# the project's folder ("npm install" recreates node_modules).

cd "$( dirname "$0" )/.."
PROJECT=$( basename "$PWD" )
PARENT=$( dirname "$PWD" )

VERSION=$( sed -n "s/.*fapp\.version = '\(.*\)';.*/\1/p" changelog/version.js )
if [ -z "$VERSION" ]; then
    echo "changelog/version.js has no version" >&2
    exit 1
fi

read -r -p 'optional name =' NAME
NAME=$( echo "$NAME" | tr -s '[:space:]/' '-' | sed 's/-$//' )
ZIPPED="$VERSION-$PROJECT${NAME:+-$NAME}"

# the zip is made from a copy, so that it unpacks to a folder of its own name
TEMP=$( mktemp -d )
trap 'rm -rf "$TEMP"' EXIT
rsync -a --exclude /excluded --exclude /node_modules --exclude .git \
    ./ "$TEMP/$ZIPPED/"
( cd "$TEMP" && zip -rq "$ZIPPED.zip" "$ZIPPED" )
mv -f "$TEMP/$ZIPPED.zip" "$PARENT/"
echo "Zipped to $PARENT/$ZIPPED.zip"
