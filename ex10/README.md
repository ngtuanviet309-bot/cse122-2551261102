# Bài 10: Trang Biểu mẫu liên hệ khách hàng (HTML5 Form)

## Description

Trang biểu mẫu "Liên hệ với chúng tôi" bằng HTML5 Form và CSS3.

- Khung thẻ `<article class="the-form">` rộng tối đa 660px, bo góc 12px, nền trắng, `overflow: hidden`, đổ bóng.
- Đầu thẻ `<header>` nền xanh cổ vịt `#0f766e`, chữ trắng, `padding: 20px 26px`, gồm tiêu đề và mô tả.
- Hàng 1: Họ và tên (`type="text"`) và Email (`type="email"`) trên 2 cột (`.dong-2-cot`, `grid-template-columns: 1fr 1fr`, `gap: 16px`).
- Hàng 2: Số điện thoại (`type="tel"`) và danh sách chọn Chủ đề (`<select>`: Hỏi về khoá học, Hỗ trợ kỹ thuật, Khác).
- Hàng 3: Nội dung dùng `<textarea rows="4">` toàn chiều rộng.
- Hàng 4: Hộp kiểm `<input type="checkbox">` kèm nhãn "Tôi đồng ý nhận email phản hồi."
- Hàng 5: Nút Gửi liên hệ (`type="submit"`, nền `#0f766e`, chữ trắng) và Nhập lại (`type="reset"`, nền `#e2e8f0`).
- Mỗi ô nhập liên kết với nhãn bằng `<label for="...">` và `<input id="...">`.
- Không sử dụng ảnh ngoài. Trang hiển thị tốt trên cả máy tính và điện thoại (responsive).

## Installation

Không cần cài phần mềm nào, chỉ cần một trình duyệt web (Chrome, Edge, Firefox...).

```bash
git clone https://github.com/ngtuanviet309-bot/cse122-2551261102.git
cd cse122-2551261102/ex10
```

## Usage

Mở tệp `index.html` bằng trình duyệt.

Cấu trúc thư mục:

```
ex10/
├── README.md
├── index.html
└── css/
    └── style.css
```

## Author/Contact

- Họ và tên: Nguyễn Tuấn Việt
- Mã sinh viên: 2551261102
- Lớp: 67TTNT1
- Email: ngtuanviet309@gmail.com
