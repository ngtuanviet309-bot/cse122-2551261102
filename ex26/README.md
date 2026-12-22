# Bài 26: Form đăng ký CLB Lập trình Web với Bootstrap 6

## Description

Biểu mẫu "Đăng ký Câu lạc bộ Lập trình Web" thiết kế bằng Bootstrap 6 (6.0.0-alpha.2), nạp qua CDN (JS nạp dạng `type="module"`, sau đó mới nạp `js/script.js`).

- Thân trang `<body class="bg-1 py-7">` chứa `.container`; biểu mẫu đặt trong thẻ `.card.club-card.shadow-sm.mx-auto` căn giữa, `css/style.css` khai báo `.club-card { max-width: 720px; }`.
- Tiêu đề `.card-header.bg-success.fg-contrast-success.fw-bold.fs-lg`, phần thân `.card-body.p-7`.
- Biểu mẫu `<form id="frmClb" class="row g-5" data-bs-validate>`: mỗi ô nhập là một cột đồng thời là `.form-field` (nhãn `label.form-label.fw-semibold` ở trên, điều khiển ở dưới).
  - Hàng 1 (2 cột `.md:col-6`): Họ và tên (`id="hoTen"`) và Mã sinh viên (`id="maSv"`), `input.form-control` `required`.
  - Hàng 2 (2 cột `.md:col-6`): Email (`type="email"`, `required`) và danh sách chọn Lớp `<select class="form-control">` gồm 64KTPM1, 64KTPM2, 64CNTT1, 64HTTT1.
  - Hàng 3 (`.col-12.form-group`): Kỹ năng yêu thích với 3 radio `.radio` (`name="kn"`) nằm ngang trong `.d-flex.flex-wrap.gap-7`: HTML5 / CSS3 (mặc định chọn), JavaScript, Bootstrap 6; mỗi nhãn `for` khớp `id`.
  - Hàng 4 (`.col-12`): Mục tiêu tham gia, `textarea.form-control` `rows="3"`.
  - Hàng 5 (`.col-12.form-field`): ô đánh dấu `input.check` (`checked`, `required`) kèm nhãn cam kết.
  - Hàng 6 (`.col-12.text-end`): nút `btn-solid theme-secondary` "Nhập lại" (`type="reset"`) và `btn-solid theme-success` "Đăng ký ngay" (`type="submit"`).
- Hộp kết quả `<div id="ketQua" class="alert theme-success mt-5 mb-0 d-none" role="alert">` ngay dưới form.
- JavaScript (`js/script.js`): khi gửi biểu mẫu thì chặn tải lại trang (`event.preventDefault()`), kiểm tra các trường bắt buộc bằng `checkValidity()`; nếu hợp lệ thì ghi vào `#ketQua` dòng "Đăng ký thành công: Họ tên (Mã SV - Lớp) | Kỹ năng: ..." và bỏ lớp `d-none`. Khi bấm "Nhập lại" thì ẩn lại hộp thông báo.

Lưu ý: cần kết nối Internet để tải Bootstrap từ CDN jsDelivr.

## Installation

Không cần cài phần mềm nào, chỉ cần một trình duyệt web (Chrome, Edge, Firefox...) và kết nối Internet.

```bash
git clone https://github.com/ngtuanviet309-bot/cse122-2551261102.git
cd cse122-2551261102/ex26
```

## Usage

Mở tệp `index.html` bằng trình duyệt, điền thông tin rồi bấm "Đăng ký ngay".

Cấu trúc thư mục:

```
ex26/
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
