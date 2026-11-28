@echo off
chcp 65001 >nul
echo ====================================================
echo   梯子馆 TIZIGUAN.CLUB — 本地一键预览
echo ====================================================
if not exist "out\index.html" (
  echo 未检测到构建目录 out\，正在执行 npm run build ...
  call npm run build
)
echo 正在启动本地静态预览服务器：http://localhost:3026
npx serve out -l 3026
pause
