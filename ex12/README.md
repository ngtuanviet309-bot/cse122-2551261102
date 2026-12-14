# Bài 12: Ứng dụng In lịch tờ theo Ngày - Tháng - Năm

## Description

Trang mô phỏng một tờ lịch bloc truyền thống kết hợp biểu mẫu tra cứu, dùng HTML5, CSS3 và JavaScript.

- Nền trang lặp ảnh `images/Nen.gif`, khung chính `.khung-bai` rộng tối đa 420px, nền `rgba(255,255,255,0.94)`, bo góc 10px, đổ bóng.
- Tờ lịch `#ket-qua` gồm 4 dòng căn giữa: Năm (đỏ `#C62828`, 14px), Tháng (xanh `#1565C0`, 18px), Số ngày (đỏ, 52px, in đậm), Thứ trong tuần (xanh, 18px).
- Thứ trong tuần được tính tự động từ Ngày/Tháng/Năm bằng `new Date(year, monthIndex, day)` và `Intl.DateTimeFormat('vi-VN', { weekday: 'long' })`.
- Dòng lời chào `#loi-chao` (đỏ, nghiêng) lấy giờ thực tế bằng `new Date().getHours()`: "Chào buổi sáng!" (trước 12h), "Chào buổi chiều!" (12h-17h), "Chào buổi tối!" (từ 18h).
- Biểu mẫu `#form-lich` viền `2px solid #1565C0`, gồm 3 ô nhập số (Ngày, Tháng, Năm) và nút "In lịch". Khi bấm nút, sự kiện `submit` được xử lý và chặn tải lại trang bằng `event.preventDefault()`, tờ lịch cập nhật ngay lập tức.
- Kiểm tra dữ liệu: ngày không tồn tại (ví dụ 31/02) sẽ hiện thông báo lỗi.
- Trang hiển thị tốt trên cả máy tính và điện thoại (responsive).

## Installation

Không cần cài phần mềm nào, chỉ cần một trình duyệt web (Chrome, Edge, Firefox...).

```bash
git clone https://github.com/ngtuanviet309-bot/cse122-2551261102.git
cd cse122-2551261102/ex12
```

## Usage

Mở tệp `index.html` bằng trình duyệt, nhập Ngày, Tháng, Năm rồi bấm "In lịch".

Cấu trúc thư mục:

```
ex12/
├── README.md
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    └── Nen.gif
```

## Author/Contact

- Họ và tên: Nguyễn Tuấn Việt
- Mã sinh viên: 2551261102
- Lớp: 67TTNT1
- Email: ngtuanviet309@gmail.com
