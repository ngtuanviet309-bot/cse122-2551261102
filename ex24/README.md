# Bài 24: Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)

## Description

Trang "Bảng giá khoá học" gồm 3 gói dịch vụ, viết bằng HTML5 và CSS3 thuần (không dùng Bootstrap).

- Lưới 3 cột bằng nhau `repeat(3, 1fr)`; ba thẻ cao bằng nhau, nút của cả ba thẻ nằm thẳng hàng ở đáy (Flexbox dọc trong thẻ, danh sách quyền lợi `flex: 1`).
- Gói 1 - Starter (CƠ BẢN): giá 0 đ, gồm 12 bài HTML/CSS, Video hướng dẫn, Hỗ trợ qua email, nút "Bắt đầu".
- Gói 2 - Pro (PHỔ BIẾN NHẤT, nổi bật ở giữa): giá 499 k/tháng, gồm 30 bài HTML/CSS/JS, Bootstrap 6, Chấm bài + phản hồi, Hỗ trợ 1-1, nút "Đăng ký ngay" nền chàm `#4f46e5` chữ trắng.
- Gói 3 - Team (NÂNG CAO): giá 1.2 tr/tháng, gồm Mọi quyền lợi gói Pro, Dự án nhóm, Mentor riêng, nút "Liên hệ".
- Làm nổi bật gói giữa `.plan.hot`: viền chàm `2px solid #4f46e5`, nhấc cao thẻ bằng `transform: translateY(-10px)` và đổ bóng màu `rgba(79, 70, 229, 0.22)`.
- Trên màn hình hẹp (≤ 768px) lưới chuyển thành 1 cột và bỏ `translateY` của gói Pro.
- Hiệu ứng chuyển động: thẻ nhấc nhẹ khi rê chuột (`transition`).
- Không sử dụng ảnh ngoài.

## Installation

Không cần cài phần mềm nào, chỉ cần một trình duyệt web (Chrome, Edge, Firefox...).

```bash
git clone https://github.com/ngtuanviet309-bot/cse122-2551261102.git
cd cse122-2551261102/ex24
```

## Usage

Mở tệp `index.html` bằng trình duyệt.

Cấu trúc thư mục:

```
ex24/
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
