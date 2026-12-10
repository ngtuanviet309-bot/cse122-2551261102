# Bài 09: Trang Hồ sơ cá nhân trực tuyến (CV Online)

## Description

Trang hồ sơ cá nhân (CV) của sinh viên bằng HTML5 và CSS3, dạng thẻ 2 cột.

- Khung thẻ `<article class="the-cv">` dùng CSS Grid (`grid-template-columns: 280px 1fr`), bo góc 12px, `overflow: hidden`.
- Cột trái `<aside class="cot-trai">`: nền chuyển sắc `linear-gradient(180deg, #1565C0, #0d3f7a)`, chữ trắng, có avatar chữ viết tắt "NA" hình tròn 110px vẽ bằng CSS (Flexbox + `border-radius: 50%`), họ tên, chức danh và danh sách thông tin liên hệ.
- Cột phải `.cot-phai`: nền trắng gồm 4 mục Giới thiệu, Kỹ năng, Học vấn, Liên kết. Tiêu đề mục `h3` màu `#1565C0` có viền dưới `2px solid #e3ebf5`.
- Danh sách kỹ năng gồm 5 thẻ dạng viên thuốc (`border-radius: 999px`).
- Không dùng ảnh ngoài, avatar vẽ hoàn toàn bằng CSS.
- Trang hiển thị tốt trên cả máy tính và điện thoại (responsive).

## Installation

Không cần cài phần mềm nào, chỉ cần một trình duyệt web (Chrome, Edge, Firefox...).

```bash
git clone https://github.com/ngtuanviet309-bot/cse122-2551261102.git
cd cse122-2551261102/ex09
```

## Usage

Mở tệp `index.html` bằng trình duyệt.

Cấu trúc thư mục:

```
ex09/
├── README.md
├── index.html
└── css/
    └── style.css
```

## Author/Contact

- Họ và tên: Nguyễn Tuấn Việt
- Mã sinh viên: 2551261102
- Lớp: 67TTNT1
- Email: ngtuanviet309@gmail.com
