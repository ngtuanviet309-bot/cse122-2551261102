# Bài 14: Trang chuyên đề "6 Kỳ quan thiên nhiên Việt Nam"

## Description

Trang chuyên đề giới thiệu 6 kỳ quan thiên nhiên Việt Nam, các thẻ được kết xuất từ mảng dữ liệu đối tượng JavaScript và trình bày bằng CSS Grid 3 cột.

- Dải `<header>` nền xanh lá cây đậm `#2E7D32`, tiêu đề chữ vàng tươi `#FFEB3B`, căn giữa, `padding: 18px`.
- Đoạn dẫn nhập `.dan-nhap` chữ xanh đậm `#1b5e20`, in nghiêng, viền dưới `#e0e6df`, `padding: 14px 24px`.
- Lưới `.luoi-ky-quan` gồm 3 cột × 2 hàng (`repeat(3, 1fr)`, `gap: 18px`, `padding: 20px 24px`).
- Mỗi thẻ `<article class="the">` có viền `1px solid #e0e6df`, bo góc 8px, ảnh cao 150px (`object-fit: cover`) với viền đáy `3px solid #2E7D32`, tiêu đề đánh số từ 1. đến 6. và đoạn mô tả.
- Dữ liệu 6 kỳ quan nằm trong mảng đối tượng `wonders` ở `js/script.js`, mỗi phần tử gồm tên, đường dẫn ảnh và mô tả.
- Trang hiển thị tốt trên cả máy tính và điện thoại (responsive: 3 cột, 2 cột, 1 cột).

## Installation

Không cần cài phần mềm nào, chỉ cần một trình duyệt web (Chrome, Edge, Firefox...).

```bash
git clone https://github.com/ngtuanviet309-bot/cse122-2551261102.git
cd cse122-2551261102/ex14
```

## Usage

Mở tệp `index.html` bằng trình duyệt.

Cấu trúc thư mục:

```
ex14/
├── README.md
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── 5-mekong.jpg
    └── 6-phong-nha.jpg
```

## Author/Contact

- Họ và tên: Nguyễn Tuấn Việt
- Mã sinh viên: 2551261102
- Lớp: 67TTNT1
- Email: ngtuanviet309@gmail.com
