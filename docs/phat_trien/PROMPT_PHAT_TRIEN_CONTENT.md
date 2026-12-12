# PROMPT PHÁT TRIỂN CONTENT – VẠN KIẾP · TIÊN DUYÊN
## Myriad Fates · Immortal Affinity

Bạn là lập trình viên phụ trách phân tích và phát triển mod cho game **Vạn Kiếp Tu Tiên**. Hãy kiểm tra mã nguồn, cấu trúc dự án và các gói tài nguyên được cung cấp trước khi đề xuất hoặc triển khai nội dung mới.

Mục tiêu là mở rộng chiều sâu gameplay, tăng tương tác giữa NPC và người chơi, đồng thời kết nối các hệ thống hiện có thành một hệ sinh thái thống nhất.

Đây là dự án mod cộng đồng, phát triển cá nhân và phát hành miễn phí. Ưu tiên tính ổn định, khả năng tương thích, dễ bảo trì và chia module.

---

# I. NGUYÊN TẮC PHÁT TRIỂN

1. Trước tiên, kiểm tra toàn bộ mã nguồn và tài nguyên hiện tại.
2. Phân biệt rõ:
   - Chức năng đã tồn tại và hoạt động.
   - Chức năng đã có giao diện nhưng chưa hoàn thiện.
   - Chức năng mới cần phát triển.
   - Chức năng không thể thực hiện do giới hạn API của game.
3. Không tự ý viết lại hệ thống đang hoạt động tốt.
4. Tận dụng API, sự kiện và cơ chế sẵn có của game.
5. Không tạo dữ liệu giả khiến người chơi hiểu nhầm là tính năng game gốc.
6. Các hệ thống mới phải có thể bật/tắt độc lập nếu phù hợp.
7. Không làm hỏng dữ liệu save cũ. Nếu cần thay đổi cấu trúc dữ liệu, phải có cơ chế tương thích hoặc chuyển đổi an toàn.
8. Không triển khai hàng loạt khi chưa xác định được tính khả thi. Hãy chia thành các giai đoạn nhỏ và kiểm thử từng phần.

# II. TÀ MẠCH – MỞ RỘNG CON ĐƯỜNG TÀ TU

Tà Mạch không chỉ là một con đường tu luyện khác mà cần có hệ thống quan hệ, quyền lực, giao dịch và những lựa chọn mang tính đạo đức.

## 1. Mở rộng Dịch Ước

Hiện tại đã có những nội dung liên quan đến Dịch Ước, khế ước cưỡng chế, NPC phục vụ, quản lý, thời hạn, chấm dứt, giải phóng và chuyển giao khế ước.

Hãy nghiên cứu để mở rộng các cơ chế sau:

- Phân loại khế ước:
  - Khế ước tự nguyện.
  - Khế ước cưỡng chế.
  - Khế ước trao đổi lợi ích.
  - Khế ước chủ tớ đặc biệt.
- Mỗi khế ước có điều kiện, thời hạn, quyền lợi và nghĩa vụ riêng.
- NPC có thể có thái độ khác nhau đối với khế ước dựa trên tính cách, cảnh giới, quan hệ và hoàn cảnh.
- Bổ sung cơ chế trung thành, bất mãn, phản kháng và tìm cách thoát khỏi khế ước.
- Người chơi có thể ban thưởng, đối xử tốt hoặc trừng phạt NPC, từ đó ảnh hưởng đến thái độ của họ.
- NPC có thể chủ động đề xuất thay đổi điều khoản hoặc xin giải ước khi đủ điều kiện.
- Một số NPC có thể âm thầm điều tra chủ nhân, tìm đồng minh hoặc lên kế hoạch phản kháng.
- Khế ước cấp cao có thể có thêm điều kiện đặc biệt, nhưng phải cân bằng với chi phí và rủi ro.

**Điểm quan trọng:** Dịch Ước phải là một hệ thống có tương tác hai chiều. NPC không nên chỉ là công cụ đứng yên trong danh sách quản lý.

## 2. Sự kiện liên quan đến Dịch Ước

Đề xuất các sự kiện ngẫu nhiên hoặc sự kiện theo điều kiện:

- NPC lập công và được ban thưởng.
- NPC vi phạm điều khoản.
- NPC có biểu hiện bất mãn.
- NPC phát hiện sơ hở trong khế ước.
- NPC xin giải ước.
- NPC phản bội hoặc tìm cách trốn thoát.
- NPC lập công lớn và được chủ nhân trao quyền.
- NPC có cơ hội chuộc lại tự do.
- Người chơi phát hiện một âm mưu trong nội bộ.

Các sự kiện cần có lựa chọn và hậu quả rõ ràng. Không nên chỉ hiển thị thông báo rồi kết thúc.

# III. BỆNH KIỀU – HỆ THỐNG TÍNH CÁCH VÀ CHIỀU SÂU QUAN HỆ NPC

Đây là một hệ thống tính cách và sự kiện quan hệ dành cho NPC, không phải một loại cảnh giới hay một môn phái riêng.

Mục tiêu là tạo ra những NPC có tình cảm mãnh liệt, tính chiếm hữu cao, hành vi khó đoán và có câu chuyện phát triển riêng.

## 1. Cơ chế tính cách

NPC Bệnh Kiều cần có các chỉ số hoặc trạng thái phù hợp, chẳng hạn:

- Mức độ hảo cảm.
- Mức độ tin tưởng.
- Mức độ chiếm hữu.
- Mức độ bất an.
- Mức độ ghen tuông.
- Mức độ phụ thuộc tình cảm.

Không nhất thiết phải sử dụng tất cả các chỉ số nếu điều đó khiến hệ thống quá phức tạp. Hãy nghiên cứu cách tận dụng dữ liệu tính cách và quan hệ sẵn có của game.

## 2. Hành vi và tương tác

Tùy theo tính cách và trạng thái quan hệ, NPC có thể:

- Chủ động tìm người chơi.
- Muốn dành nhiều thời gian ở bên người chơi.
- Ghen khi người chơi thân thiết với NPC khác.
- Không hài lòng khi người chơi lạnh nhạt hoặc thất hứa.
- Tặng quà hoặc chủ động tạo cơ hội gặp gỡ.
- Tìm cách duy trì mối quan hệ khi xảy ra mâu thuẫn.
- Có những phản ứng khác nhau khi người chơi có đạo lữ mới.
- Chủ động đề nghị kết làm đạo lữ nếu điều kiện phù hợp.

Không phải NPC Bệnh Kiều nào cũng có hành vi giống nhau. Hãy xây dựng một số biến thể tính cách để tạo sự khác biệt.

## 3. Sự kiện Bệnh Kiều

Đề xuất hệ thống sự kiện có điều kiện, ví dụ:

- Gặp gỡ tình cờ.
- Tặng quà bất ngờ.
- Ghen tuông khi thấy người chơi thân thiết với người khác.
- Hiểu lầm và cần giải thích.
- NPC chủ động tìm kiếm người chơi.
- NPC muốn người chơi dành thời gian cho mình.
- Mâu thuẫn do thiếu tin tưởng.
- Sự kiện hòa giải và củng cố quan hệ.
- Sự kiện NPC bộc lộ quá khứ hoặc nguyên nhân hình thành tính cách.

Các sự kiện phải có nhiều hướng giải quyết. Người chơi có thể xây dựng mối quan hệ lành mạnh hơn, giữ khoảng cách hoặc chấm dứt quan hệ.

Không biến Bệnh Kiều thành cơ chế tự động cưỡng ép người chơi. Hãy ưu tiên lựa chọn, hậu quả và tính cách riêng của NPC.

## 4. Phân biệt Bệnh Kiều với NPC thông thường

- NPC thông thường: hành vi chủ yếu dựa trên tính cách và quan hệ gốc của game.
- NPC Bệnh Kiều: có thêm những phản ứng và sự kiện đặc thù.
- Không áp dụng đồng loạt cho toàn bộ NPC.
- Cần có điều kiện để một NPC xuất hiện hoặc phát triển đặc tính này.
- Tránh để các sự kiện kích hoạt liên tục gây phiền nhiễu.

# IV. KHAI TÔNG LẬP THÀNH – PHÁT TRIỂN THẾ LỰC

Tiếp tục mở rộng hệ thống Khai Tông Lập Thành hiện có:

- Quản lý đệ tử và thành viên.
- Quản lý lãnh địa, ruộng đất và tài nguyên.
- Điểm khai thác tài nguyên, thương đội và hoạt động giao thương.
- Kho bạc, vật liệu, cấp độ công trình và bổng lộc.
- Chính sách định kỳ và các cuộc họp quản lý.
- Tửu Lâu và các hoạt động kinh tế.

Hãy nghiên cứu khả năng bổ sung:

1. Quan hệ giữa các thành viên trong thế lực.
2. Đệ tử có tính cách, năng lực và mức độ trung thành khác nhau.
3. Sự kiện tranh quyền, bất mãn hoặc lập công.
4. NPC có thể trở thành quản sự hoặc đảm nhiệm vị trí phù hợp.
5. Tác động của chính sách và phúc lợi đến lòng trung thành.
6. Liên kết hoạt động kinh tế với Ngự Trù và các hệ thống khác.

Lưu ý: Phân biệt dữ liệu quản lý riêng của mod với hệ thống tông môn, gia tộc gốc của game. Không ghi đè hoặc làm sai lệch dữ liệu game gốc.

# V. NGỰ TRÙ – PHÁT TRIỂN ẨM THỰC VÀ QUAN HỆ

Ngự Trù cần được phát triển theo hướng vừa là hệ thống chế biến linh thiện, vừa là công cụ hỗ trợ tương tác xã hội.

## 1. Món ăn tăng hảo cảm

Đây là nội dung cần ưu tiên nghiên cứu.

Đề xuất các loại linh thiện có công dụng tăng hảo cảm NPC:

- Món ăn phổ thông: nguyên liệu dễ kiếm, hiệu quả nhỏ.
- Món ăn cao cấp: cần nguyên liệu hiếm, hiệu quả tốt hơn.
- Linh thiện đặc biệt: cần công thức riêng hoặc điều kiện chế biến.
- Món ăn dành riêng cho một số loại NPC hoặc sở thích nhất định.

Mỗi món ăn cần có:
- Nguyên liệu.
- Điều kiện mở khóa.
- Cấp độ Ngự Trù cần thiết.
- Độ khó chế biến.
- Giá trị sử dụng.
- Hiệu quả tăng hảo cảm dự kiến.
- Giới hạn sử dụng hoặc thời gian hồi chiêu.

Không được để người chơi spam một món ăn nhằm tăng hảo cảm vô hạn.

## 2. Sở thích ăn uống của NPC

Nghiên cứu cơ chế NPC có sở thích ăn uống riêng:

- NPC thích một số loại món ăn.
- NPC không thích một số nguyên liệu hoặc hương vị.
- Tặng đúng món yêu thích sẽ có hiệu quả tốt hơn.
- Tặng món không hợp khẩu vị có thể không tăng hảo cảm, hoặc tạo phản ứng hài hước.
- Sở thích có thể được tìm hiểu thông qua hội thoại, quan sát hoặc sự kiện.

Không cần tạo sở thích riêng cho mọi NPC nếu dữ liệu game không hỗ trợ. Có thể phân nhóm sở thích theo tính cách, chủng tộc hoặc loại NPC.

## 3. Yến tiệc và tặng quà

Đề xuất:
- Mời NPC tham gia yến tiệc.
- Tổ chức tiệc tại động phủ hoặc Tửu Lâu nếu API cho phép.
- Tặng linh thiện cho đạo lữ, người đang tìm hiểu hoặc NPC có quan hệ đặc biệt.
- Một số món ăn có hiệu quả tốt hơn khi dùng trong sự kiện phù hợp.
- Có sự kiện giao lưu, hòa giải hoặc củng cố quan hệ thông qua ẩm thực.

## 4. Liên kết Ngự Trù với các hệ thống khác

- Với Khai Tông Lập Thành: Tửu Lâu có thể kinh doanh linh thiện.
- Với Tà Mạch: nghiên cứu khả năng sử dụng linh thiện trong nghi lễ hoặc cống phẩm, nhưng phải kiểm tra giới hạn API hiện tại.
- Với quan hệ NPC: linh thiện là một phương thức tăng hảo cảm và tạo cơ hội phát triển quan hệ.
- Với Bệnh Kiều: một số món ăn hoặc sự kiện riêng có thể tạo ra tương tác đặc biệt.
- Với Dịch Ước: có thể dùng linh thiện làm phần thưởng hoặc đãi ngộ cho NPC đang chịu khế ước.

# VI. KẾT NỐI CÁC HỆ THỐNG

Hãy nghiên cứu cách kết nối các hệ thống theo một vòng lặp gameplay tự nhiên:

1. Người chơi xây dựng thế lực thông qua Khai Tông Lập Thành.
2. Ngự Trù cung cấp linh thiện, hoạt động kinh tế và phương thức tăng hảo cảm.
3. Quan hệ NPC phát triển thông qua quà tặng, sự kiện và tương tác.
4. NPC có thể trở thành đạo lữ, thành viên hoặc nhân vật quan trọng trong thế lực nếu game hỗ trợ.
5. Tà Mạch cung cấp con đường phát triển riêng, Dịch Ước và những lựa chọn quản lý NPC đặc thù.
6. Các lựa chọn của người chơi tạo ra sự kiện và hậu quả về sau.

Không bắt buộc phải kết nối tất cả ngay từ đầu. Ưu tiên những kết nối khả thi và ít rủi ro.

# VII. YÊU CẦU PHÂN TÍCH VÀ TRIỂN KHAI

Trước khi lập trình, hãy xuất báo cáo theo cấu trúc:

**A. Hiện trạng**
- Những tính năng đã có.
- Những tính năng đang dang dở.
- Những API hoặc giới hạn kỹ thuật liên quan.

**B. Đề xuất**
- Tính năng mới.
- Cách hoạt động.
- Điều kiện kích hoạt.
- Dữ liệu cần lưu.
- Cách tương tác với các hệ thống hiện tại.

**C. Đánh giá khả thi**
- Có thể triển khai trực tiếp.
- Cần giải pháp thay thế.
- Chưa thể triển khai do giới hạn API.

**D. Lộ trình**
Chia thành các giai đoạn:
1. Hoàn thiện và sửa lỗi hệ thống hiện có.
2. Mở rộng Dịch Ước.
3. Phát triển hệ thống Bệnh Kiều.
4. Bổ sung linh thiện tăng hảo cảm và sở thích NPC.
5. Kết nối các hệ thống.
6. Kiểm thử tương thích và dữ liệu save.

Sau khi báo cáo được hoàn thành, hãy chờ xác nhận trước khi thay đổi mã nguồn quy mô lớn.

**Yêu cầu cuối cùng:** Ưu tiên gameplay có chiều sâu, NPC có tính chủ động, các lựa chọn có hậu quả và những hệ thống có thể tương tác với nhau. Không chạy theo số lượng tính năng nếu chất lượng và độ ổn định không đảm bảo.