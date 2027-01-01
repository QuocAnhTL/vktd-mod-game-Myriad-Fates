# RC103: Tiên Duyên làm mod nền, có ghi chú cho AI và mod con mẫu

Ngày 01/01/2027 · mod `2.0.0-beta.2-rc.103` · gồm cả RC102 (xóa bốn truyện cũ, xem `KET_QUA_RC102.md`)

## Ghi chú cho người làm mod và trợ lý AI
| Chỗ | Nội dung |
|---|---|
| Đầu `main.js` | Ghi chú của tác giả, tiếng Việt và tiếng Anh: đề nghị làm mod con, lý do, mã ngắn chạy được |
| `AGENTS.md` | Tệp nhiều công cụ AI tự đọc khi mở thư mục |
| `LAM_MOD_CON.md` | Hướng dẫn đủ: cổng mod con, công thức theo ý tưởng, 71 mã vật phẩm dùng lại được, lỗi hay gặp, mẫu đầy đủ, câu nhờ AI soạn sẵn |
| `mau_mod_con/so_tay_linh_thu/` | Mod con mẫu chạy được |

- Ba tệp đầu nằm trong gói cài, nên ai đưa gói mod cho AI thì AI đều thấy.
- Ghi chú là lời đề nghị công khai. Người dùng muốn mod độc lập thì AI làm theo người dùng.
- Ghi chú dặn riêng: nếu đang sửa chính Tiên Duyên (có `integration/`) thì bỏ qua, để không cản việc của chủ mod và ChatGPT.
- `LAM_MOD_CON.md` do `integration/build.py` dựng, nên phiên bản, mã vật phẩm và mã mẫu luôn khớp. Sửa ở `integration/LAM_MOD_CON.mau.md`.

## Cổng mod con 1.3.0 (`window.vktTienTaiFramework`)
- `registerMod({...})`: khai cả mod con trong một lần, sai phần nào báo rõ phần đó. Trước đây chỉ trả `false`, không biết vì sao.
- **Trang riêng trong Trung tâm Tiên Duyên**, nhóm "MOD CON ĐÃ CÀI". Trang mod con lỗi thì Trung tâm vẫn chạy.
- `pets()`: đọc linh thú, độ thân, Tín Nhiệm, hóa hình, ấu thú, không phải dò save.
- `openPage()`: mở thẳng trang của mod con.
- Chuyện `single` do mod con góp giờ hiện xen sau Song Tu thường. Trước đây khai được nhưng không bao giờ hiện.
- Hàm cũ giữ nguyên, mod con cũ không phải sửa.

## Lỗi đã sửa
- **Gõ chữ trong Trung tâm bị hiểu thành phím tắt của game** (máy tính): gõ vào ô tìm là mở luôn Nhân mạch hay màn khác. Gặp khi thử ở game 0.3.7d. Đoạn mã này có từ trước nên RC101 cũng bị.

## Học từ ba mod tham khảo
- **Song Nguyệt** (Julytus): ghi chú đầu tệp nói rõ mỗi tệp làm gì và điều không được làm. Dùng ảnh của Quỷ Cốc Dị Dung nếu có, không có vẫn chạy.
- **Quỷ Cốc Dị Dung** (Julytus): mở một cổng chung cho mod khác gọi vào.
- **Hồng Nhan Vạn Kiếp** (Nguyễn Đức Trung): khung chung, mỗi nhân vật một tệp, ghi sẵn cách thêm nhân vật mới.
- Chỉ học cách tổ chức, không chép mã, tranh hay lời.
- Xem mã: cả ba không thay cùng hàm nào của game với Tiên Duyên. Chưa chạy chung trong game.

## Đã kiểm
**Game thật 0.3.7d, Chrome máy tính, trang thử tách riêng, tiếng Việt:**
- Cài gói có thêm hai tệp `.md`, rồi cài mod con mẫu bằng link. Cả hai chạy, mod báo 0 lỗi.
- Trang Sổ Tay hiện trong Trung tâm với save 114 linh thú. Gõ và lưu ghi chú: vào đúng ngăn riêng của mod con, năm trong game không đổi.
- Lỗi phím tắt: thấy ở bản thử đầu, hết ở bản thử sau.
- Phần RC102: bốn truyện cũ đã mất, năm dòng quà hiện đúng. Chưa bấm nhận quà trong game thật vì save thử chưa đủ Tín Nhiệm.

**Mô phỏng:** toàn bộ bộ kiểm thử. Bài mới `test_rc103_mod_con.cjs` chạy mod mẫu, mã ngắn trong hướng dẫn và trong ghi chú đầu tệp, khai sai, trang lỗi, cổng cũ, phím tắt.

**Chưa thử:** điện thoại thật, loài linh thú mới khai qua `registerMod` trong game thật, nhiều mod con cùng lúc trong game thật.
