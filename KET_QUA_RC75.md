# KẾT QUẢ RC75 — Nền tảng cho kế hoạch mở rộng 112 ảnh

## Đã làm
1. **Hồ sơ người từng bị giữ (Tà Mạch)** — `captiveHistory`, bền vững theo NPC (tối đa 40 người), thay vì chỉ 6 biến cố gần nhất.
   Ghi: phe, giới, chân truyền, số lần bị giữ, năm đầu/cuối, kết cục (đang giữ, trả tự do, đào thoát, phản kích, tự nguyện ở lại, qua đời, mất dấu, thả khi đổi đạo),
   chỉ số lúc cuối và đỉnh thân mật/thù hận. Giao diện: mục "Hồ sơ người từng bị giữ" (5 người gần nhất, báo nếu NPC không còn).
   Không sinh thưởng, không đổi quan hệ game. Là dữ liệu cho hậu truyện (tái ngộ, hòa giải, hộ đạo) sau này.
2. **Sổ tranh mở rộng** — `vktTienDuyenPortraits.plan`: 6 nhóm, 112 mục; 24 ảnh Ngự thú đã có tên được đăng ký **pending** (không URL).
   Resolver trả null khi pending → giao diện dùng fallback. Khi có manifest URL Cloudinary đã xác minh thì chỉ thêm vào bảng ready.

## Rà kế hoạch với RC75
| Phần | Đã có | Còn thiếu |
|---|---|---|
| Ngự thú 6 loài | Huyền Quy, Hỏa Loan, Ly Long (template, cốt truyện, Tín Nhiệm, Họa Quyển) | Liệt Không Ưng, Phần Sơn Hổ, Bích Lân Mãng chưa có trong mod; template thật sẽ đọc từ game lúc chạy, theo tên. Chờ URL ảnh |
| Hậu truyện Tà Mạch | Giam giữ, kết cục, **hồ sơ bền vững (mới)** | Chuộc người, tái ngộ, hòa giải, hộ đạo: cần chốt cân bằng |
| Bệnh Kiều | 8 chân dung, 4 variant ID | Chưa có tính năng: cần chốt cách gán NPC |
| Động phủ | Nơi ở linh thú, Bếp Linh, Khai Tông | Khu sinh hoạt 8 phòng; game không có giờ trong ngày → chọn ngày/đêm theo cảnh |
| Đại hôn, lễ hội | Đạo Lữ, Gia thất | Nghi lễ, lịch lễ hội |
| Tiền kiếp | — | Làm cuối, dạng Mộng Ảnh/hồi ức |

## Kiểm thử
`test_rc72_giam_giu.cjs` (thêm hồ sơ), `test_rc75_so_tranh.cjs`. Toàn bộ test cũ: đạt. Chưa chạy trong game thật.
