@echo off
set BRAINSTORM_DIR=D:\StepSphere\.superpowers\brainstorm\20260429165804
set BRAINSTORM_HOST=127.0.0.1
set BRAINSTORM_URL_HOST=localhost

set "NODE_PATH=C:\Users\70214\.cache\opencode\packages\superpowers@git+https_\github.com\obra\superpowers.git\node_modules\superpowers\skills\brainstorming\scripts"

node "%NODE_PATH%\server.cjs"
pause
