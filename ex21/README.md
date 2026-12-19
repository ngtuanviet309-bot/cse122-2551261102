# Bài 21: Bố cục cổng thông tin 4 vùng với CSS Grid Areas

## Description

Trang cổng thông tin "Hệ thống bài tập Lập trình Web" chia giao diện thành 4 vùng rõ rệt bằng CSS Grid Areas, thay thế hoàn toàn thẻ `<frameset>` lỗi thời.

- Khai báo bản đồ vùng bằng `grid-template-areas`: `"banner banner banner"` và `"menu main qc"` (`grid-template-columns: 200px 1fr 180px`).
- Vùng Banner (`grid-area: banner`): kéo dài suốt 3 cột, nền đỏ `#C62828` kết hợp ảnh nền `Nen_banner.jpg`, bên trái là logo `LogoTT.gif`, bên cạnh là tiêu đề "Hệ thống bài tập Lập trình Web".
- Vùng Menu dọc bên trái (`grid-area: menu`, rộng 200px): nền chuyển sắc đỏ `#C62828` đến `#8E0000`, gồm 4 mục liên kết: Ngôn ngữ HTML, Ngôn ngữ JavaScript, Các đối tượng trong JavaScript, CSS và bố cục hiện đại.
- Vùng nội dung chính (`grid-area: main`): tiêu đề "Bài tập HTML cơ bản", dải danh sách bài tập nền vàng và khung nội dung có viền.
- Vùng quảng cáo bên phải (`grid-area: qc`): hai ảnh `Qcao01.gif` và `Qcao02.gif`.
- Quy tắc `@media` gộp về 1 cột trên thiết bị di động (banner, menu, main, qc xếp chồng lên nhau).

## Installation

Không cần cài phần mềm nào, chỉ cần một trình duyệt web (Chrome, Edge, Firefox...).

```bash
git clone https://github.com/ngtuanviet309-bot/cse122-2551261102.git
cd cse122-2551261102/ex21
```

## Usage

Mở tệp `index.html` bằng trình duyệt.

Cấu trúc thư mục:

```
ex21/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── LogoTT.gif
    ├── Nen_banner.jpg
    ├── Qcao01.gif
    └── Qcao02.gif
```

## Author/Contact

- Họ và tên: Nguyễn Tuấn Việt
- Mã sinh viên: 2551261102
- Lớp: 67TTNT1
- Email: ngtuanviet309@gmail.com
