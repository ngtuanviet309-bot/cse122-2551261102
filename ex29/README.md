# Bài 29: Bảng kết quả học tập & Phân trang (Bootstrap 6)

## Giới thiệu

Trang bảng dữ liệu kết quả học tập sinh viên kiểu bảng quản trị: thẻ Card chứa bảng 5 sinh viên với nhãn trạng thái màu và thanh phân trang 1–3 bấm chuyển trang được, dựng bằng Bootstrap 6.0.0-alpha.2.

## Chức năng chính

- Đầu thẻ `d-flex justify-content-between align-items-center`: tiêu đề `h4.fw-bold` "Bảng kết quả học tập" và nhãn `badge badge-lg theme-primary` "Học kỳ 2 - 2026".
- Bảng trong `.table-responsive` (cuộn ngang trên màn hình hẹp): `table table-striped table-hover align-middle`, phần đầu `thead data-bs-theme="dark"` với 6 cột `#`, Mã SV, Họ và tên, Lớp, Điểm TB, Trạng thái.
- 5 dòng dữ liệu sinh viên (2251172001–2251172005); trạng thái dùng `badge theme-success` "Đạt" hoặc `badge theme-warning` "Thi lại".
- Phân trang `ul.pagination.justify-content-center`: nút Trước, các trang 1, 2, 3, nút Sau; đoạn JavaScript module trong trang đổi trang đang chọn (`.active`, `aria-current="page"`) và bật/tắt trạng thái `.disabled` của Trước / Sau.
- Responsive (≤ 480px giảm đệm) và hỗ trợ giao diện tối (`prefers-color-scheme: dark`).

## Cấu trúc thư mục

```text
ex29/
├── index.html
├── README.md
└── css/
    └── style.css
```

## Cách chạy

Mở trực tiếp tệp `index.html` bằng trình duyệt, hoặc dùng Live Server trong Visual Studio Code.

## Công nghệ sử dụng

- **HTML5**: Semantic HTML (`main`, `header`, `nav`, `table`), thuộc tính `scope`, `aria-*`.
- **Bootstrap 6.0.0-alpha.2**: Table (`table-striped`, `table-hover`, `align-middle`, `table-responsive`), Badge (`badge-lg theme-*`), Pagination, Card, các lớp tiện ích.
- **JavaScript**: module, DOM API, `classList`, `addEventListener`, `aria-current`.
- **CSS3**: biến CSS (`:root`), responsive `@media`, `@media (prefers-color-scheme: dark)`, `@media (prefers-reduced-motion: reduce)`.

## Tác giả
- Họ và tên: Nguyễn Tuấn Việt
- Mã sinh viên: 2551261102
- Lớp: 67TTNT1
- Email: ngtuanviet309@gmail.com 
