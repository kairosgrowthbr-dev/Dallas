#!/bin/bash
# run.sh modulo "cena1 cena2" teste|final threads [fracoes]
cd /tmp/claude-0/s/741264037278/scratchpad/b3d/nov
exec ../env/bin/python -I -c "import sys; sys.path.insert(0,'.'); sys.argv=['x']; import roda; roda.roda('$1','$2'.split(),'$3',$4,'$5')" 2>&1 | grep -vE "Saved:|^Fra|^$|CUEW|Time:"
