#!/bin/sh
# สร้างโมเดลใหม่ทั้งหมด: เขียนทับ ../model-*.js และไฟล์ .blend ในโฟลเดอร์นี้
cd "$(dirname "$0")" && for f in man forklift shop1 tools5 elec1 elec6 veh scene; do python3 $f.py || exit 1; done
