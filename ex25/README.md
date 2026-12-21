# Bài 25: Trang du lịch với Navbar & Grid (Bootstrap 6)

## Description

Trang chủ giới thiệu các điểm đến du lịch của CSE.TLU Travel, thiết kế bằng thư viện Bootstrap 6 (6.0.0-alpha.2), nạp qua CDN (JS nạp dạng `type="module"`).

- Thân trang nền xám nhạt `<body class="bg-1">`.
- Thanh điều hướng `<nav class="navbar lg:navbar-expand bg-primary" data-bs-theme="dark">`: thương hiệu "CSE.TLU Travel", nút thu gọn `navbar-toggler` và menu `<dialog class="drawer drawer-end">` gồm 3 mục Trang chủ, Điểm đến, Liên hệ. Từ 1024px trở lên menu nằm ngang, dưới 1024px thu vào nút hamburger và trượt ra dạng drawer từ bên phải.
- Khối tiêu đề mở đầu (Hero Banner) trong `.container.py-7`: `.p-7.mb-7.bg-white.rounded-5.shadow-sm`, tiêu đề `h1.fs-3xl.fw-bold` "Khám phá Việt Nam".
- Danh sách 3 địa danh trên lưới 12 cột `.row.g-7`, mỗi địa danh trong cột `.md:col-4` (từ 768px chia 3 cột bằng nhau, màn hình nhỏ xếp chồng 1 cột) với thẻ `.card.h-100.shadow-sm` đồng chiều cao: Vịnh Hạ Long, Thác Bản Giốc, Đỉnh Fansipan.
- `css/style.css`: `.card-img-top { height: 180px; object-fit: cover; }` để 3 ảnh luôn cao bằng nhau.
- Chân trang `<footer class="bg-black fg-white text-center py-5 mt-7">` hiển thị "© 2026 CSE.TLU - Bootstrap 6".


## Installation

Không cần cài phần mềm nào, chỉ cần một trình duyệt web (Chrome, Edge, Firefox...) và kết nối Internet.

```bash
git clone https://github.com/ngtuanviet309-bot/cse122-2551261102.git
cd cse122-2551261102/ex25
```

## Usage

Mở tệp `index.html` bằng trình duyệt. Kéo hẹp cửa sổ dưới 1024px để thấy nút hamburger, bấm vào sẽ mở drawer menu.

Cấu trúc thư mục:

```
ex25/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 3-thac-ban-gioc.jpg
    └── 4-fansipan.jpg
```

## Author/Contact

- Họ và tên: Nguyễn Tuấn Việt
- Mã sinh viên: 2551261102
- Lớp: 67TTNT1
- Email: ngtuanviet309@gmail.com
