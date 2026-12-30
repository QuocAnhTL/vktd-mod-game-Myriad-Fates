# Đổi bình chọn mà không cần ra bản mod mới

Phiếu khảo sát của chủ mod đã gắn sẵn trong mod. Khi có mạng, mod đọc thêm tệp `integration/polls.json` ở nhánh `main` của kho này. Sửa tệp là người chơi thấy, chậm nhất khoảng 12 giờ, hoặc ngay khi họ bấm **Làm mới**.

## Cách làm
1. Mở [integration/polls.json](https://github.com/QuocAnhTL/vktd-mod-game-Myriad-Fates/blob/main/integration/polls.json) → biểu tượng bút chì.
2. Thêm hoặc sửa một khối như dưới đây.
3. **Commit changes** vào `main`.
4. Vào game → Trung tâm → Bình Chọn → **Làm mới** để xem lại.

```json
{
  "id": "tranh-moi-03",
  "title": {"vi": "Vẽ thêm con nào?", "en": "Which beast next?", "zh": "下一只画谁？"},
  "description": {"vi": "Chọn một con.", "en": "Pick one.", "zh": "请选一只。"},
  "url": "https://docs.google.com/forms/d/e/…/viewform",
  "priority": 20,
  "status": "active",
  "deadline": "2027-01-15T16:59:59Z"
}
```

| Ô | Ghi gì |
|---|---|
| `id` | Chữ không dấu, số, `-`, `_`. Không trùng nhau. **Câu hỏi mới thì đổi id mới**, không thì người đã xem không thấy dấu chưa xem |
| `title`, `description` | Đủ ba thứ tiếng. Tên tối đa 120 ký tự, mô tả 600 |
| `url` | Google Forms (link trả lời kết thúc bằng `/viewform`), `forms.gle`, Discord, GitHub Discussions, StrawPoll, Menti, Microsoft Forms, SurveyMonkey. Bắt đầu bằng `https://` |
| `priority` | Số nguyên, lớn hơn thì lên trên |
| `status` | `active` đang mở, `ended` đã đóng (vẫn hiện), `hidden` ẩn |
| `deadline` | Giờ quốc tế, bằng giờ Việt Nam trừ 7. Không có hạn thì ghi `null` |

Tối đa 32 bình chọn. Các khối cách nhau bằng dấu phẩy, khối cuối không có phẩy.

**Sai một chỗ thì mod bỏ cả tệp** và giữ danh sách cũ, báo "Chưa kiểm tra được lúc này". Trước khi lưu nên dán thử vào [jsonlint.com](https://jsonlint.com).

Không đưa link **chỉnh sửa** của Google Forms (`/edit`) vào đây, mod cũng từ chối link đó.
