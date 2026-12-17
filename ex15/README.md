# Bài 15: Ứng dụng Máy tính bỏ túi đơn giản (Calculator)

## Description

Máy tính bỏ túi hoạt động thực tế, viết bằng HTML5, CSS3 và JavaScript.

- Vỏ máy `.may-tinh` rộng 320px, nền `#111827`, bo góc 16px, đổ bóng sâu `0 20px 50px rgba(0,0,0,0.5)`.
- Màn hình `.man-hinh` nền xanh rêu tối `#022c22`, chữ xanh lá sáng `#4ade80`, phông monospace, căn phải, gồm 2 dòng: `.phep-tinh` hiển thị biểu thức đang nhập (ví dụ `12 + 8 × 3`) và `.ket-qua` hiển thị kết quả cỡ 34px (ví dụ `36`).
- Bàn phím lưới 4 cột × 5 hàng (`grid-template-columns: repeat(4, 1fr)`):
  - Nút số 0-9 và dấu `.` nền `#25313f`, nút `0` kéo dài 2 cột (`grid-column: span 2`).
  - Nút phép tính `+`, `−`, `×`, `÷`, `%`, `( )` nền `#0d6efd`.
  - Nút `C` xóa sạch màn hình (nền `#dc2626`), nút `=` tính kết quả (nền `#16a34a`).
- Lắng nghe sự kiện bấm phím (`keydown`): dùng được bàn phím máy tính (số, `+ - * /`, `%`, `( )`, `Enter`, `Backspace`, `Esc`).
- Tính biểu thức an toàn: không dùng `eval()`, thay vào đó là bộ phân tích biểu thức riêng (tokenizer và phân tích đệ quy) hỗ trợ độ ưu tiên toán tử, dấu ngoặc, số âm, số thập phân.
- Dấu `%` là phép chia lấy dư. Chia cho 0 hoặc biểu thức sai sẽ hiện thông báo lỗi.
- Không sử dụng ảnh ngoài. Trang hiển thị tốt trên cả máy tính và điện thoại.

## Installation

Không cần cài phần mềm nào, chỉ cần một trình duyệt web (Chrome, Edge, Firefox...).

```bash
git clone https://github.com/ngtuanviet309-bot/cse122-2551261102.git
cd cse122-2551261102/ex15
```

## Usage

Mở tệp `index.html` bằng trình duyệt, bấm các nút hoặc gõ phím để tính toán.

Cấu trúc thư mục:

```
ex15/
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
