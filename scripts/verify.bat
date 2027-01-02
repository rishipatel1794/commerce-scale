@echo off
setlocal

pushd "%~dp0.." || exit /b 1

echo ========================================
echo CommerceScale - Project Verification
echo ========================================

if /i "%~1"=="--fix" (
    echo Formatting project...
    call pnpm format
    if errorlevel 1 goto :failed
)

echo.
echo [1/5] Checking formatting...
call pnpm format:check
if errorlevel 1 goto :failed

echo.
echo [2/5] Checking TypeScript...
call pnpm typecheck
if errorlevel 1 goto :failed

echo.
echo [3/5] Running ESLint...
call pnpm lint
if errorlevel 1 goto :failed

echo.
echo [4/5] Running tests...
call pnpm test
if errorlevel 1 goto :failed

echo.
echo [5/5] Building project...
call pnpm build
if errorlevel 1 goto :failed

echo.
echo ========================================
echo All checks passed successfully!
echo ========================================

popd
exit /b 0

:failed
set "rc=%errorlevel%"
echo.
echo Verification failed. Exit code: %rc%
popd
exit /b %rc%