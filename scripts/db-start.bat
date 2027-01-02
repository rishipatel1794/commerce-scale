@echo off
setlocal
pushd "%~dp0.." || exit /b 1

echo Starting CommerceScale PostgreSQL...

docker compose up -d --wait postgres
set "rc=%errorlevel%"

popd
exit /b %rc%