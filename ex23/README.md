# Bài 23: Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

## Description

Trang "Thư viện ảnh — Hiệu ứng Hover" gồm 6 bức ảnh danh thắng xếp trên lưới 3 cột, viết bằng HTML5 và CSS3.

- Lưới ảnh `.luoi-anh` 3 cột bằng nhau (`grid-template-columns: repeat(3, 1fr)`), cắt tràn khung bằng `overflow: hidden`.
- Mỗi ô ảnh `.o-anh` (thẻ `<figure>`) bo góc 12px, đổ bóng mềm, bên trong có thẻ `<img>` cao 180px (`object-fit: cover`).
- Hiệu ứng phóng to ảnh mượt khi rê chuột: `.o-anh:hover img { transform: scale(1.12); }` kết hợp `transition`.
- Lớp phủ tên địa danh `.lop-phu` đặt ở đáy mỗi ô bằng `position: absolute`, nền chuyển sắc `linear-gradient` từ trong suốt sang đen mờ.
- Trang hiển thị tốt trên cả máy tính và điện thoại (responsive: 3 cột, 2 cột, 1 cột).

Danh sách ảnh (thư mục `images/`):

| Địa danh | Tệp ảnh |
|----------|---------|
| Vịnh Hạ Long | 1-vinh-ha-long.jpg |
| Hang Sơn Đoòng | 2-son-doong.jpg |
| Thác Bản Giốc | 3-thac-ban-gioc.jpg |
| Fansipan | 4-fansipan.jpg |
| Đồng bằng sông Cửu Long | 5-mekong.jpg |
| Động Phong Nha | 6-phong-nha.jpg |

## Installation

Không cần cài phần mềm nào, chỉ cần một trình duyệt web (Chrome, Edge, Firefox...).

```bash
git clone https://github.com/ngtuanviet309-bot/cse122-2551261102.git
cd cse122-2551261102/ex23
```

## Usage

Mở tệp `index.html` bằng trình duyệt và rê chuột lên từng ảnh để xem hiệu ứng phóng to.

Cấu trúc thư mục:

```
ex23/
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
