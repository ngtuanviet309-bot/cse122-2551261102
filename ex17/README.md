# Bài 17: Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)

## Description

Biểu mẫu "Đăng ký tài khoản" kiểm tra dữ liệu đầu vào phía trình duyệt (Client-side Validation) bằng JavaScript, viết bằng HTML5, CSS3 và JavaScript.

- Khung biểu mẫu `<form class="the-dk">` rộng tối đa 560px, nền trắng, viền `#fed7aa`, bo góc 12px, đặt trên nền trang kem cam `#fff7ed`.
- 4 trường dữ liệu và quy tắc kiểm tra:
  - Họ và tên: không để trống, tối thiểu 2 ký tự.
  - Email: đúng định dạng địa chỉ thư điện tử bằng biểu thức chính quy (có `@` và tên miền phía sau, ví dụ `an.nv@tlu.edu.vn`).
  - Mật khẩu: ít nhất 6 ký tự.
  - Xác nhận mật khẩu: không rỗng và khớp chính xác với ô Mật khẩu.
- Trường không hợp lệ: ô `input.loi` viền đỏ `2px solid #dc2626`, nền hồng nhạt `#fef2f2`, dòng thông báo `div.tb.loi` chữ đỏ `#dc2626` dạng "✗ [lý do lỗi]".
- Trường hợp lệ: ô viền xanh lá `#16a34a`, dòng thông báo chữ xanh lá dạng "✓ Hợp lệ".
- Kiểm tra ngay khi bấm nút "Đăng ký" (sự kiện `submit`, chặn gửi bằng `preventDefault()` và đưa con trỏ tới ô lỗi đầu tiên) và cả khi người dùng gõ sửa (sự kiện `input`). Đổi Mật khẩu thì ô Xác nhận được kiểm tra lại.
- Nút "Đăng ký" `<button type="submit">` nền `#c2410c`, chữ trắng, rộng 100%, bo góc 8px.
- Không sử dụng ảnh ngoài. Trang hiển thị tốt trên cả máy tính và điện thoại (responsive).

## Installation

Không cần cài phần mềm nào, chỉ cần một trình duyệt web (Chrome, Edge, Firefox...).

```bash
git clone https://github.com/ngtuanviet309-bot/cse122-2551261102.git
cd cse122-2551261102/ex17
```

## Usage

Mở tệp `index.html` bằng trình duyệt, nhập thông tin và quan sát phản hồi ngay dưới từng ô.

Cấu trúc thư mục:

```
ex17/
├── README.md
├── index.html
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Author/Contact

- Họ và tên: Nguyễn Tuấn Việt
- Mã sinh viên: 2551261102
- Lớp: 67TTNT1
- Email: ngtuanviet309@gmail.com
