$ErrorActionPreference = "Stop"

$repoRoot = Split-Path -Parent $PSScriptRoot
$dockerFilePath = Join-Path $repoRoot "Dockerfile"

$dockerUsername = "snillosh"
$imageName = "uk-politics-quiz"
$imageTag = "latest"

$linuxUser = "bevan"
$linuxHost = "192.168.1.107"
$linuxDeployPath = "/home/bevan/docker/ukPoliticsQuiz"

$fullImageName = "${dockerUsername}/${imageName}:${imageTag}"

Write-Host "Building Docker image..." -ForegroundColor Green
docker build -t $fullImageName -f $dockerFilePath $repoRoot
if ($LASTEXITCODE -ne 0) { throw "Docker build failed" }

Write-Host "Pushing Docker image..." -ForegroundColor Green
docker push $fullImageName
if ($LASTEXITCODE -ne 0) { throw "Docker push failed" }

$commands = @"
set -e
cd $linuxDeployPath
docker pull $fullImageName
docker compose up -d
docker image prune -f
"@ -replace "`r",""

Write-Host "Deploying on server..." -ForegroundColor Green
ssh "${linuxUser}@${linuxHost}" "bash -lc '$commands'"
if ($LASTEXITCODE -ne 0) { throw "Remote deploy failed" }

Write-Host "Deployment complete!" -ForegroundColor Cyan
