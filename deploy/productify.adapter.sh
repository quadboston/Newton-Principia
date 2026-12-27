#!/bin/bash -e
#usage: productify.adapter.sh BOOKID
#can be called from any working dir

BOOKID="$1"
ME="$(realpath "${BASH_SOURCE[0]}")"
SUITE=$(dirname "$(dirname "$ME")")
cd "$SUITE" #todm redundant? is this required in php?

#in this synatax, no uglification will be done:
deploy/concat0uglify.sh $BOOKID
#exit  #tests above part of this script

#deploy/concatenate.sh $BOOKID
#to uglify, do use:
# ... concat0uglify.sh $BOOKID uglify

#JS concatenation does not do the move of texts,
#texts are in bshelf/.../content folder,
#this content is being moved by this statement:
deploy/move-to-prod-folder.php $SUITE $BOOKID

