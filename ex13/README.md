# Bài 13: Đồng hồ số điện tử thời gian thực (setInterval)

## Description

Trang đồng hồ số điện tử hiển thị thời gian thực theo định dạng `hh:mm:ss` kèm lời chào theo giờ hệ thống, dùng HTML5, CSS3 và JavaScript.

- Khung đồng hồ nền đen `#000000` hiển thị 6 chữ số (2 chữ số giờ, 2 chữ số phút, 2 chữ số giây) bằng các ảnh `00.gif` đến `09.gif`, ngăn cách bởi 2 ảnh dấu hai chấm nhấp nháy `haicham.gif`.
- Mỗi số được tách thành chữ số hàng chục (`Math.floor(n / 10)`) và hàng đơn vị (`n % 10`) rồi ánh xạ sang ảnh tương ứng.
- Hàm `capNhat()` được gọi bằng `setInterval(capNhat, 1000)` để đồng hồ tự nhảy mỗi giây.
- Lời chào lấy theo giờ hệ thống bằng `new Date().getHours()`: "Chào buổi sáng" (trước 12h), "Chào buổi chiều" (12h-17h), "Chào buổi tối" (từ 18h).
- Trang hiển thị tốt trên cả máy tính và điện thoại (responsive).

## Installation

Không cần cài phần mềm nào, chỉ cần một trình duyệt web (Chrome, Edge, Firefox...).

```bash
git clone https://github.com/ngtuanviet309-bot/cse122-2551261102.git
cd cse122-2551261102/ex13
```

## Usage

Mở tệp `index.html` bằng trình duyệt, đồng hồ sẽ tự chạy.

Cấu trúc thư mục:

```
ex13/
├── README.md
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── 00.gif ... 09.gif
    └── haicham.gif
```

## Author/Contact

- Họ và tên: Nguyễn Tuấn Việt
- Mã sinh viên: 2551261102
- Lớp: 67TTNT1
- Email: ngtuanviet309@gmail.com
