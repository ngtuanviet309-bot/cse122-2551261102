# Bài 08 – Cổng thông tin “Ai? Cái gì? Ở đâu? …”

## Giới thiệu

Trang web giới thiệu năm chuyên mục gồm **Tình yêu và gia đình**, **Sức khỏe**, **Du lịch**, **Ẩm thực** và **Âm nhạc**.

Giao diện có menu dọc bên trái và nội dung bên phải. Mỗi chuyên mục có thanh tiêu đề nền xanh, các bài viết ngắn kèm ảnh minh họa và liên kết **Về đầu trang**. Mục Du lịch có một bài minh họa về Vịnh Hạ Long.

## Cấu trúc thư mục

```text
cse122-2551261102/
└── ex08/
    ├── index.html
    ├── README.md
    ├── css/
    │   └── style.css
    └── images/
        ├── traucau.jpg
        ├── comtrua.jpg
        ├── Suc_khoe_03.jpg
        ├── nosmoke.jpg
        ├── du-lich.jpg
        ├── Am_thuc.jpg
        ├── nhac_thieu_nhi.jpg
        └── Nhac_dan_ca.jpg
```

## Giải thích các dòng code chính

| Dòng code | Ý nghĩa |
| --- | --- |
| `grid-template-columns: 210px 1fr;` | Menu bên trái rộng `210px`. Vùng nội dung bên phải chiếm phần còn lại. |
| `href="#tinh-yeu"` | Khi bấm vào menu, trình duyệt cuộn đến phần có `id="tinh-yeu"`. |
| `href="#top"` | Đưa người đọc về phần đầu trang có `id="top"`. |
| `scroll-behavior: smooth;` | Tạo hiệu ứng cuộn mượt khi bấm liên kết trong trang. |
| `grid-template-columns: minmax(0, 1fr) 140px;` | Trong mỗi bài viết, cột chữ lấy phần chiều rộng còn lại và cột ảnh bên phải rộng `140px`. |
| `src="images/traucau.jpg"` | Tìm tệp `traucau.jpg` trong thư mục `images` cạnh `index.html`. |

Khi màn hình rộng từ `640px` trở xuống, menu chuyển lên phía trên và cột ảnh thu nhỏ để vừa màn hình.

## Author/Contact

- Họ và tên: Nguyễn Tuấn Việt
- Mã sinh viên: 2551261102
- Lớp: 67TTNT1
- Email: ngtuanviet309@gmail.com

