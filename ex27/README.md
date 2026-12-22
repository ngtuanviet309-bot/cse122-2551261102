# Bài 27: Danh lam thắng cảnh với Card, Dialog & Accordion (Bootstrap 6)

## Description

Trang "Danh lam thắng cảnh" kết hợp 3 thành phần của Bootstrap 6: Card, Dialog và Accordion. Bootstrap 6.0.0-alpha.2 được nạp qua CDN, JavaScript nạp dạng module.

- Nền trang `.bg-1`, nội dung trong `.container`; tiêu đề `h2.text-center.fg-danger.mb-5` "Danh lam thắng cảnh".
- Lưới 3 thẻ địa danh `.row.g-7` (khoảng cách 1.5rem), mỗi cột dùng `sm:col-6 lg:col-4` (1 cột trên điện thoại, 2 cột từ `sm` 576px, 3 cột từ `lg` 1024px).
- Mỗi thẻ `.card.h-100.shadow-sm` gồm ảnh `.card-img-top` cao 175px (`object-fit: cover`, khai báo trong `css/style.css`) và `.card-body` gồm tiêu đề `h5.card-title`, mô tả `p.card-text.fg-3` và nút `button.btn-solid.theme-danger.mt-auto.w-100` "Chi tiết" mở hộp thoại bằng `data-bs-toggle="dialog"` `data-bs-target="#md"`. Mỗi nút mang `data-title` và `data-info` chứa tên và thông tin lịch trình, giá vé của địa danh.
- Khối Câu hỏi thường gặp `div.accordion.theme-primary#ac` (`.mt-7.shadow-sm`) gồm 2 mục `<details class="accordion-item" name="ac">`: mục 1 "Kinh nghiệm du lịch" mặc định mở (`open`), mục 2 "Chi phí dự kiến" mặc định đóng. Các mục cùng `name="ac"` nên mở mục này thì mục kia tự đóng, không cần JavaScript.
- Hộp thoại `<dialog class="dialog" id="md">` gồm `.dialog-header` (tiêu đề `h5.dialog-title#mdTitle` và nút `.btn-close`), `.dialog-body#mdBody` và `.dialog-footer` có nút "Đóng" (`data-bs-dismiss="dialog"`).
- Trong một `<script type="module">`, lắng nghe sự kiện `show.bs.dialog` trên `#md`; `event.relatedTarget` là nút "Chi tiết" đã bấm, đọc `data-title` / `data-info` của nút để gán vào `#mdTitle` và `#mdBody`.

Lưu ý: cần kết nối Internet để tải Bootstrap từ CDN jsDelivr.

## Installation

Không cần cài phần mềm nào, chỉ cần một trình duyệt web (Chrome, Edge, Firefox...) và kết nối Internet.

```bash
git clone https://github.com/ngtuanviet309-bot/cse122-2551261102.git
cd cse122-2551261102/ex27
```

## Usage

Mở tệp `index.html` bằng trình duyệt, bấm "Chi tiết" để mở hộp thoại, bấm tiêu đề các mục để mở hoặc đóng Accordion.

Cấu trúc thư mục:

```
ex27/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── 2-son-doong.jpg
    ├── 5-mekong.jpg
    └── 6-phong-nha.jpg
```

## Author/Contact

- Họ và tên: Nguyễn Tuấn Việt
- Mã sinh viên: 2551261102
- Lớp: 67TTNT1
- Email: ngtuanviet309@gmail.com
