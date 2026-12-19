# Bài 20: Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter

## Description

Ứng dụng thử nghiệm 13 hiệu ứng ảnh, nâng cấp từ IE Filter cũ sang chuẩn CSS3 Filter & Transform hiện đại, viết bằng HTML5, CSS3, SVG và JavaScript.

- Khung trưng bày ảnh ở giữa `.khung-anh`: nền tối `#1c2226`, bo góc 12px, hiển thị ảnh `images/hoahong.gif` và dòng chữ nghệ thuật "Special For You" in nghiêng, màu vàng ánh kim chuyển sắc bằng `linear-gradient` và `background-clip: text`.
- Thanh điều khiển `.thanh-nut` gồm 13 nút: Gray, Xray, Invert, FlipH, FlipV, Glow, Shadow, Bold Shadow, DropShadow, Blur, Wave, Mask, Alpha.
- Mặc định nút Gray được chọn (`grayscale(1)`). Khi bấm vào bất kỳ nút nào, nút đó sáng màu xanh `#0d6efd` và bức ảnh lập tức chuyển sang hiệu ứng tương ứng với chuyển động mượt (`transition`).
- Kỹ thuật sử dụng:
  - Thuộc tính `filter`: `grayscale`, `invert`, `drop-shadow`, `blur`, `opacity`.
  - Thuộc tính `transform`: `scaleX(-1)` (FlipH), `scaleY(-1)` (FlipV).
  - Bộ lọc SVG `<svg><filter id="song">` (`feTurbulence` + `feDisplacementMap`) tạo hiệu ứng gợn sóng (Wave).
  - Mặt nạ `mask-image` cho hiệu ứng Mask.
- Trang hiển thị tốt trên cả máy tính và điện thoại (responsive).

| Nút | Cách thực hiện bằng CSS3 |
|-----|--------------------------|
| Gray | `grayscale(1)` |
| Xray | `grayscale(1) invert(1)` |
| Invert | `invert(1)` |
| FlipH | `transform: scaleX(-1)` |
| FlipV | `transform: scaleY(-1)` |
| Glow | `drop-shadow` vàng, tỏa sáng |
| Shadow | `drop-shadow` mờ lệch phải-dưới |
| Bold Shadow | 2 lớp `drop-shadow` cứng |
| DropShadow | `drop-shadow` đổ xuống phía dưới |
| Blur | `blur(4px)` |
| Wave | `filter: url(#song)` (SVG Filter) |
| Mask | `mask-image: radial-gradient(...)` |
| Alpha | `opacity(0.4)` |

## Installation

Không cần cài phần mềm nào, chỉ cần một trình duyệt web (Chrome, Edge, Firefox...).

```bash
git clone https://github.com/ngtuanviet309-bot/cse122-2551261102.git
cd cse122-2551261102/ex20
```

## Usage

Mở tệp `index.html` bằng trình duyệt và bấm các nút để xem từng hiệu ứng.

Cấu trúc thư mục:

```
ex20/
├── README.md
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    └── hoahong.gif
```

## Author/Contact

- Họ và tên: Nguyễn Tuấn Việt
- Mã sinh viên: 2551261102
- Lớp: 67TTNT1
- Email: ngtuanviet309@gmail.com
