# KẾT QUẢ RC59 — "Rủ đồng hành" báo đúng lý do

Trước đây game chỉ trả `busy`, mod hiện "Game chưa cho đồng hành (busy)". RC59 đọc lại đúng các điều kiện đồng hành của game (bản 12/2026, `canInviteCompanion`) bằng API công khai và báo cụ thể:
- Đang giữ chức do mod khác giao (vd. Chưởng quỹ Vạn Bảo Các) → bãi chức ở mod đó.
- Danh phận chưa đủ: game chỉ cho Bằng Hữu, Tri Kỷ, Kết Nghĩa, Đạo Lữ, con cháu. Hiện thân linh thú bắt đầu ở "Quen biết" → cần Kết giao trước.
- Đã đủ 2 người đồng hành; đang đi xa / ở quốc gia khác / bế quan / gặp nạn / dưỡng thương.
- Hồi chiêu: bị từ chối thì 3 năm; chia tay thì 10 năm; tối đa 2 lần rủ trong 10 năm.
- Bị từ chối do xác suất (hảo cảm, chênh cảnh giới) cũng báo rõ.

Chỉ đọc, không sửa save. Test: `test_rc59_dong_hanh.cjs` + toàn bộ bộ cũ đạt (mock). Chưa chạy trong game thật.
