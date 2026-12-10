# Bài 11: Thư viện ảnh danh thắng Việt Nam (figure / figcaption)

## Description

Trang thư viện ảnh 6 danh thắng tiêu biểu của Việt Nam bằng HTML5 và CSS3, dùng cặp thẻ ngữ nghĩa `<figure>` và `<figcaption>`.

- Giao diện nền tối `#0f172a`, chữ sáng `#e2e8f0`, mô tả phụ màu xám xanh `#94a3b8`.
- Khung `.thu-vien` rộng tối đa 1000px, căn giữa bằng `margin: 0 auto`.
- Lưới ảnh `.luoi-anh`: 3 cột bằng nhau (`grid-template-columns: repeat(3, 1fr)`) × 2 hàng, khoảng cách 18px.
- Mỗi danh thắng nằm trong một thẻ `<figure>` nền `#1e293b`, bo góc 10px, `margin: 0` để xóa lề mặc định 40px, bên trong gồm `<img>` và `<figcaption>`.
- Cả 6 ảnh có kích thước gốc khác nhau nhưng đều cao đúng 170px, không méo hình nhờ `height: 170px; object-fit: cover; display: block`.
- Trang hiển thị tốt trên cả máy tính và điện thoại (responsive: 3 cột, 2 cột, 1 cột).

Danh sách ảnh (thư mục `images/`):

| Hình | Danh thắng                  | Tệp ảnh              |
|------|-----------------------------|----------------------|
| 1    | Vịnh Hạ Long                | 1-vinh-ha-long.jpg   |
| 2    | Hang Sơn Đoòng              | 2-son-doong.jpg      |
| 3    | Thác Bản Giốc               | 3-thac-ban-gioc.jpg  |
| 4    | Fansipan                    | 4-fansipan.jpg       |
| 5    | Đồng bằng sông Cửu Long     | 5-mekong.jpg         |
| 6    | Động Phong Nha              | 6-phong-nha.jpg      |

## Installation

Không cần cài phần mềm nào, chỉ cần một trình duyệt web (Chrome, Edge, Firefox...).

```bash
git clone https://github.com/ngtuanviet309-bot/cse122-2551261102.git
cd cse122-2551261102/ex11
```

## Usage

Mở tệp `index.html` bằng trình duyệt.

Cấu trúc thư mục:

```
ex11/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── 5-mekong.jpg
    └── 6-phong-nha.jpg
```

## Author/Contact

- Họ và tên: Nguyễn Tuấn Việt
- Mã sinh viên: 2551261102
- Lớp: 67TTNT1
- Email: ngtuanviet309@gmail.com
