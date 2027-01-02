#!/bin/bash -e

# Builds index.prod.html and prod/, see deployment-engine.php.
php "$( dirname "$0" )/deployment-engine.php"
