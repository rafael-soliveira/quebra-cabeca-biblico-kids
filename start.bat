@echo off
chcp 65001 >nul
title Quebra-Cabeca Biblico Kids - Expo Server

echo ========================================
echo  QUEBRA-CABECA BIBLICO KIDS
echo  Servidor Expo
echo ========================================
echo.

echo Parando processos anteriores do Node...
taskkill /F /IM node.exe >nul 2>&1
timeout /t 3 >nul
echo.

echo Iniciando servidor Expo...
echo Aguarde aparecer o QR code abaixo...
echo.
echo CELULAR E COMPUTADOR PRECISAM ESTAR NA MESMA REDE WIFI!
echo.

npx expo start --port 19007

pause
