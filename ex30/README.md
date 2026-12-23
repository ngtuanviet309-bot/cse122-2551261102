# Bài 30: Bảng điều khiển quản trị Admin Dashboard (Bootstrap 6)

## Giới thiệu

Trang bảng điều khiển quản trị học phần Web "CSE.TLU Admin" theo bố cục 2 cột: thanh điều hướng bên trái và vùng nội dung gồm 4 thẻ thống kê có thanh tiến độ cùng danh sách tiến độ theo chương, dựng bằng Bootstrap 6.0.0-alpha.2.

## Chức năng chính

- Bố cục `row.g-0.min-vh-100` chiếm toàn màn hình: `aside.sidebar.bg-inverse.fg-white.p-5` rộng 230px (khai báo trong `css/style.css`) và `main.col.p-7` co giãn phần còn lại.
- Sidebar: tiêu đề "CSE.TLU Admin", menu dọc `ul.nav.flex-column` gồm Tổng quan (đang chọn `.active.bg-primary.fg-white.rounded`, `aria-current="page"`), Sinh viên, Bài tập, Báo cáo.
- Đầu vùng nội dung: tiêu đề `h3.fw-bold` "Bảng điều khiển học phần Web" và nút `btn-solid theme-primary btn-sm` "+ Thêm bài tập".
- 4 thẻ thống kê `md:col-3` (`card shadow-sm border-0 h-100`): Sinh viên 128 (80%, `fg-primary`), Đã nộp 96 (75%, `fg-success`), Chưa nộp 32 (25%, `fg-warning`), Điểm TB 7.8 (78%, `fg-danger`); mỗi thẻ có thanh `.progress` cao 6px (`role="progressbar"`, `aria-valuenow`).
- Thẻ "Tiến độ theo chương" (`card-header bg-white fw-bold` + `ul.list-group.list-group-flush`) liệt kê 4 chương kèm nhãn `badge theme-*`: Chương 1: HTML5 Cơ bản (Hoàn thành 100%), Chương 2: JavaScript DOM (Đang học 85%), Chương 3: CSS3 Hiện đại (Đang học 70%), Chương 4: Bootstrap 6 (Mới mở 50%).
- Responsive: dưới 768px sidebar chiếm toàn bộ chiều rộng; màn hình ≤ 480px giảm đệm và cho phép nội dung xuống dòng; hỗ trợ giao diện tối (`prefers-color-scheme: dark`).

## Cấu trúc thư mục

```text
ex30/
├── index.html
├── README.md
└── css/
    └── style.css
```

## Cách chạy

Mở trực tiếp tệp `index.html` bằng trình duyệt, hoặc dùng Live Server trong Visual Studio Code.

## Công nghệ sử dụng

- **HTML5**: Semantic HTML (`aside`, `nav`, `main`, `header`, `section`), `role="progressbar"`, `aria-*`.
- **Bootstrap 6.0.0-alpha.2**: Grid (`row g-0`, `md:col-3`), Card, Progress, List Group, Badge, các lớp tiện ích (`fg-*`, `bg-inverse`, `p-7`…).
- **CSS3**: biến CSS (`:root`), tùy biến `--bs-progress-height`, responsive `@media`, `@media (prefers-color-scheme: dark)`, `@media (prefers-reduced-motion: reduce)`.

## Tác giả
- Họ và tên: Nguyễn Tuấn Việt
- Mã sinh viên: 2551261102
- Lớp: 67TTNT1
- Email: ngtuanviet309@gmail.com 
