#!/bin/sh
# Вызывай после подключения Mac к Wi‑Fi (в т.ч. хотспот айфона). Нужен запущенный Metro (`npm start`).
IP=$(ipconfig getifaddr en0 2>/dev/null || true)
if [ -z "$IP" ]; then
  echo "en0: нет IP — сначала подключи Wi‑Fi / хотспот на Mac."
  exit 1
fi
EXP="exp://${IP}:8081"
STATUS="http://${IP}:8081/status"
OUT="$HOME/Downloads/qarp-expo-device.txt"
{
  echo "Сгенерировано: $(date -Iseconds)"
  echo "Exp:    $EXP"
  echo "Status: $STATUS"
  echo ""
  echo "На айфоне (той же сети): Safari → Status-URL выше → должен быть packager-status:running"
} >"$OUT"
QRE=$(command -v qrencode 2>/dev/null || true)
if [ -z "$QRE" ] && [ -x /opt/homebrew/bin/qrencode ]; then QRE=/opt/homebrew/bin/qrencode; fi
if [ -n "$QRE" ]; then echo "$EXP" | "$QRE" -o "$HOME/Downloads/qarp-expo-device-qr.png" -s 12; else echo "(qrencode не найден — поставь: brew install qrencode)"; fi
CODE=$(curl -s -o /dev/null -w "%{http_code}" --connect-timeout 3 "http://127.0.0.1:8081/status" || echo "000")
echo "Metro localhost:8081 → HTTP $CODE"
echo "Файлы: $OUT"
echo "$HOME/Downloads/qarp-expo-device-qr.png"
echo "---"
echo "$EXP"
