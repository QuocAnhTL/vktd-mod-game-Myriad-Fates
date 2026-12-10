# Kiểm thử RC35 — 30/11/2026

- `node --check main.js`: PASS — 
- `node integration/test.cjs`: PASS — PASS single entry; four module combinations; actions, tick and modifier counts; isolated old save keys
- `node integration/test_rc34.cjs`: PASS — PASS RC34: NPC and pet probability boundaries, cap, cooldown, pregnancy, four school ties, refusal, access and save guards.
- `node integration/test_treasury_rc34.cjs`: PASS — PASS 20 native treasury cases across sect/clan
- `node integration/test_rc35.cjs`: PASS — PASS RC35: opt-in off by default, restores native portrait, never resolves/patches image when off

Chưa chạy Playwright hoặc kiểm thử UI trực tiếp. Chưa thử save thật, hai mod cùng bật trong trình duyệt, hoặc vòng đời NPC qua nhiều kiếp. Test RC35 kiểm chứng riêng nhánh tùy chọn ảnh mặc định tắt.
