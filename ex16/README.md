# Bài 16: Ứng dụng Quản lý danh sách việc cần làm (To-do List)

## Description

Ứng dụng To-do List viết bằng HTML5, CSS3 và JavaScript: quản lý mảng trạng thái công việc, thao tác DOM để thêm mới, xoá, bật/tắt trạng thái hoàn thành (`done`) và tự động đếm số việc chưa hoàn thành.

- Khung ứng dụng `<article class="ung-dung">` rộng tối đa 600px, nền trắng, bo góc 12px, `overflow: hidden`, đổ bóng `0 14px 34px rgba(0,0,0,0.1)`.
- Thanh tiêu đề `<header>` nền tím đậm `#6d28d9`, chữ trắng, `padding: 18px 24px`, có tiêu đề và mô tả phụ.
- Thanh nhập `<form class="thanh-nhap">` gồm ô `input` (`flex: 1`) và nút "Thêm" nền `#6d28d9`. Nhập tên việc rồi bấm "Thêm" hoặc nhấn phím Enter để thêm, ô nhập được xoá trắng.
- Mỗi công việc `<li>` có ô đánh dấu vuông bo góc `.o-kiem`, tên việc `.ten-viec` và nút "Xoá" `.nut-xoa` (nền `#fde2e2`, chữ `#b91c1c`, `border-radius: 6px`, `padding: 5px 12px`). Viền dưới mỗi dòng `1px dashed #ede9fe`.
- Bấm vào dòng hoặc ô vuông để đổi trạng thái hoàn thành (`li.done`): ô vuông tô tím `#6d28d9`, tên việc gạch ngang (`line-through`) và chuyển màu xám `#9ca3af`.
- Chân danh sách `.chan-trang` tự động cập nhật dòng "Còn X việc chưa hoàn thành" sau mỗi thao tác thêm, xoá hoặc đánh dấu.
- Không sử dụng ảnh ngoài. Trang hiển thị tốt trên cả máy tính và điện thoại (responsive).

## Installation

Không cần cài phần mềm nào, chỉ cần một trình duyệt web (Chrome, Edge, Firefox...).

```bash
git clone https://github.com/ngtuanviet309-bot/cse122-2551261102.git
cd cse122-2551261102/ex16
```

## Usage

Mở tệp `index.html` bằng trình duyệt, nhập tên công việc rồi bấm "Thêm" hoặc nhấn Enter.

Cấu trúc thư mục:

```
ex16/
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
