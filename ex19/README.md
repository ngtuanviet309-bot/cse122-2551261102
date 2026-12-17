# Bài 19: Trang địa danh "Mũi Né – Huyền bí và quyến rũ"

## Description

Trang giới thiệu địa danh Mũi Né (Phan Thiết) bằng HTML5 và CSS3.

- Bố cục 2 cột bằng CSS Grid: ảnh bên trái, chữ bên phải (`grid-template-columns: 300px 1fr`, `gap: 24px`).
- Cột trái (300px): ảnh đồi cát `images/muine.jpg` bo góc 8px và có bóng đổ `box-shadow`.
- Cột phải:
  - Tiêu đề "Mũi Né – Huyền bí và quyến rũ" màu vàng đồng `#C9A227`, cỡ 28px, có hiệu ứng bóng đổ kép (`text-shadow` với 2 lớp bóng).
  - Khung nội dung viền nét đứt `2px dashed #E07B00`, bo góc 8px, bên trong gồm 2 đoạn văn.
  - Các từ khóa địa danh (**Phan Thiết**, **Hòn Rơm**) được tô nổi bật bằng thẻ `<strong>` màu đỏ.
- Trang hiển thị tốt trên cả máy tính và điện thoại (responsive).

## Installation

Không cần cài phần mềm nào, chỉ cần một trình duyệt web (Chrome, Edge, Firefox...).

```bash
git clone https://github.com/ngtuanviet309-bot/cse122-2551261102.git
cd cse122-2551261102/ex19
```

## Usage

Mở tệp `index.html` bằng trình duyệt.

Cấu trúc thư mục:

```
ex19/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    └── muine.jpg
```

## Author/Contact

- Họ và tên: Nguyễn Tuấn Việt
- Mã sinh viên: 2551261102
- Lớp: 67TTNT1
- Email: ngtuanviet309@gmail.com
