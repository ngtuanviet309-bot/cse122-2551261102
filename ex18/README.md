# Bài 18: Bài viết "Bông điên điển" & Danh sách ẩm thực 2 cột

## Description

Trang bài viết ẩm thực "Bông điên điển - Món ngon mùa nước nổi" kèm hộp chuyên đề "Hương vị miền Nam", viết bằng HTML5 và CSS3.

- Tiêu đề chính 2 dòng: `<h1>Bông điên điển <span>Món ngon mùa nước nổi</span></h1>` màu cam đậm `#E65100`, cỡ 30px; `h1 span` đặt `display: block`, `font-size: 0.6em`, `font-weight: 400`.
- Khung bài báo `.cot-bai` bố cục 2 cột tỉ lệ `2fr 1fr`, `gap: 24px` (`display: grid`). Cột trái có 2 đoạn văn, cột phải là ảnh `images/Diendien.jpg` bo góc 8px.
- Drop cap chỉ áp dụng cho đoạn văn đầu tiên bằng `.cot-bai p:first-of-type::first-letter` (chữ `#E65100`, cỡ 3rem, in đậm, `float: left`).
- Hộp phụ `<aside>` "Hương vị miền Nam": viền xanh lá `2px solid #2E7D32`, nền xanh nhạt `#f4fbf4`, tiêu đề xanh in nghiêng, danh sách 7 đặc sản `<ul>` chia thành 2 cột bằng `columns: 2`.
- Trang hiển thị tốt trên cả máy tính và điện thoại (responsive).

## Installation

Không cần cài phần mềm nào, chỉ cần một trình duyệt web (Chrome, Edge, Firefox...).

```bash
git clone https://github.com/ngtuanviet309-bot/cse122-2551261102.git
cd cse122-2551261102/ex18
```

## Usage

Mở tệp `index.html` bằng trình duyệt.

Cấu trúc thư mục:

```
ex18/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    └── Diendien.jpg
```

## Author/Contact

- Họ và tên: Nguyễn Tuấn Việt
- Mã sinh viên: 2551261102
- Lớp: 67TTNT1
- Email: ngtuanviet309@gmail.com
