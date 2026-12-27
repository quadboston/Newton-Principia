#!/bin/bash -e
#usage: productify.sh
#can be called from any working dir
#on dec 2026 is identical to productify.sh in any book

ME="$(realpath "${BASH_SOURCE[0]}")"
BOOK_ABS=$(dirname "$(dirname "$ME")")
BOOKID=$(basename "$BOOK_ABS")
SUITE=$(dirname "$(dirname "$BOOK_ABS")")
"$SUITE"/deploy/productify.adapter.sh "$BOOKID" "$SUITE"
#read -r -p "done, press Enter to exit..." #-r raw mode
#printf "\n\n"
exit




#possibly fails with and witout 2>&1:
#bs all output is traped in promts insid
#OUTPUT=$("$SUITE"/deploy/productify.adapter.sh "$BOOK" "$SUITE" 2>&1)
#EXIT_CODE=$?
#printf "$OUTPUT\n"
if [[ "$EXIT_CODE" -eq 0 ]]; then
    read -r -p "done, press Enter to exit..." #-r raw mode
    printf "\n\n"
else
    printf "execution error: ""$OUTPUT\n"
    read -r -p "press Enter to exit..." #-r raw mode
    printf "\n\n"
fi
