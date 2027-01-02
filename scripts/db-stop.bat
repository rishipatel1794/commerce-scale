@echo off
setlocal
pushd "%~dp0.." || exit /b 1

echo Stopping CommerceScale PostgreSQL...

docker compose stop postgres
set "rc=%errorlevel%"

popd
exit /b %rc%