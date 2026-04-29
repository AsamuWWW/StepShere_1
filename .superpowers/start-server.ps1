param(
    [string]$SessionDir = "D:\StepSphere\.superpowers\brainstorm\default"
)
$scriptDir = "C:\Users\70214\.cache\opencode\packages\superpowers@git+https_\github.com\obra\superpowers.git\node_modules\superpowers\skills\brainstorming\scripts"

New-Item -ItemType Directory -Force -Path "$SessionDir\content" | Out-Null
New-Item -ItemType Directory -Force -Path "$SessionDir\state" | Out-Null
New-Item -ItemType Directory -Force -Path "D:\StepSphere\.superpowers\brainstorm\default\content" | Out-Null
New-Item -ItemType Directory -Force -Path "D:\StepSphere\.superpowers\brainstorm\default\state" | Out-Null

$env:BRAINSTORM_DIR = $SessionDir
$env:BRAINSTORM_HOST = "127.0.0.1"
$env:BRAINSTORM_URL_HOST = "localhost"
$env:BRAINSTORM_OWNER_PID = "$pid"

node "$scriptDir\server.cjs"
