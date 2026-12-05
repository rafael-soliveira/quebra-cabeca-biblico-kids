@echo off
chcp 65001 >nul
taskkill /F /IM node.exe >nul 2>&1
timeout /t 3 >nul
echo Iniciando Expo na porta 19010...
npx expo start --port 19010 > expo-session.log 2>&1
