# Bài 06: Bảng danh sách "Các món ngon Hà Nội"

## Description

Trang web liệt kê 8 món ngon Hà Nội trong một bảng dữ liệu, dùng HTML5 và CSS3.

- Nền trang màu kem ấm `#FAF3E0`, tiêu đề "Các món ngon Hà Nội" màu cam đậm `#E65100`, căn giữa.
- Bố cục 2 cột bằng CSS Grid (`grid-template-columns: 220px 1fr`): cột trái là ảnh minh họa, cột phải là bảng dữ liệu.
- Bảng dùng các thẻ ngữ nghĩa `<table>`, `<thead>`, `<tbody>`, `<tr>`, `<th>`, `<td>`, gộp viền bằng `border-collapse: collapse`.
- Hàng tiêu đề nền cam `#E65100`, chữ trắng in đậm.
- Cột STT rộng 60px, căn giữa. Cột "Tên món ăn" căn trái.
- Các dòng dữ liệu tô nền xen kẽ bằng `tbody tr:nth-child(even)`: dòng lẻ `#FFFFFF`, dòng chẵn `#FDF8EF`, ngăn cách bằng đường kẻ `#E0D6C2`.
- Trang hiển thị tốt trên cả máy tính và điện thoại (responsive).

## Installation

Không cần cài phần mềm nào, chỉ cần một trình duyệt web (Chrome, Edge, Firefox...).

```bash
git clone https://github.com/ngtuanviet309-bot/cse122-2551261102.git
cd cse122-2551261102/ex06
```

## Usage

Mở tệp `index.html` bằng trình duyệt.

Cấu trúc thư mục:

```
ex06/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    └── Bat.gif
```

## Author/Contact

- Họ và tên: Nguyễn Tuấn Việt
- Mã sinh viên: 2551261102
- Lớp: 67TTNT1
- Email: ngtuanviet309@gmail.com
