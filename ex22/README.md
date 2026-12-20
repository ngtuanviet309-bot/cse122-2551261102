# Bài 22: Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS

## Description

Trang minh họa kỹ thuật Dark / Light Theme hiện đại bằng HTML5, CSS3 (CSS Custom Properties) và JavaScript.

- Hệ thống biến màu CSS:
  - Chế độ Sáng (`:root`): `--nen: #ffffff`, `--chu: #0f172a`, `--the: #f1f5f9`, `--vien: #e2e8f0`, `--nhan: #2563eb`.
  - Chế độ Tối (`body.toi`): `--nen: #0f172a`, `--chu: #e2e8f0`, `--the: #1e293b`, `--vien: #334155`, `--nhan: #60a5fa`.
- Thanh đầu trang `.thanh-dau`: bên trái là tiêu đề "Chế độ Tối / Sáng", bên phải là nút gạt hình viên thuốc `.cong-gat` (64px × 32px) có chấm tròn trắng trượt qua lại.
- JavaScript: bấm nút gạt thì thêm/bỏ class `toi` trên `<body>`, mọi thành phần tự đổi màu. Mặc định trang mở ở chế độ Tối (giống giao diện mục tiêu của đề), lựa chọn của người dùng được ghi nhớ bằng `localStorage`.
- Hiệu ứng chuyển màu mượt bằng `transition` cho nền, chữ, viền và chấm tròn trượt.
- Nút gạt có `role="switch"` và `aria-checked` để hỗ trợ trình đọc màn hình.
- Không sử dụng ảnh ngoài. Trang hiển thị tốt trên cả máy tính và điện thoại (responsive).

## Installation

Không cần cài phần mềm nào, chỉ cần một trình duyệt web (Chrome, Edge, Firefox...).

```bash
git clone https://github.com/ngtuanviet309-bot/cse122-2551261102.git
cd cse122-2551261102/ex22
```

## Usage

Mở tệp `index.html` bằng trình duyệt và bấm nút gạt ở góc phải để đổi giữa chế độ Sáng và Tối.

Cấu trúc thư mục:

```
ex22/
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
