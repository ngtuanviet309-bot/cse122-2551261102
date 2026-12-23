# Bài 28: Trình chiếu ảnh Carousel & Tabs (Bootstrap 6)

## Description

Trang giới thiệu hành trình du lịch kết hợp Carousel (trình chiếu ảnh) và Nav Pills / Tabs (chuyển tab thông tin). Bootstrap 6.0.0-alpha.2 được nạp qua CDN, JavaScript nạp dạng module.

- Nền trang `.bg-1`, nội dung trong `.container` giới hạn `max-width: 900px` (viết trong `css/style.css`); tiêu đề `h1.text-center.fg-primary.fw-bold` "Khám phá điểm đến".
- Bộ trình chiếu ảnh `div#trinh.carousel.carousel-overlay.slide` bo góc, cắt tràn và đổ bóng (`.rounded.overflow-hidden.shadow`). Khối `.carousel-inner` gồm 3 `.carousel-item` (ảnh `img.d-block.w-100` cao 360px, `object-fit: cover`), slide đầu có `.active`:
  - Slide 1: `images/1-vinh-ha-long.jpg` - "Vịnh Hạ Long", "Kỳ quan thiên nhiên thế giới".
  - Slide 2: `images/2-son-doong.jpg` - "Hang Sơn Đoòng", "Khám phá lòng đất kỳ vĩ".
  - Slide 3: `images/3-thac-ban-gioc.jpg` - "Thác Bản Giốc", "Vẻ đẹp biên cương Việt Nam".
- Hộp chú thích tự dựng bằng tiện ích (v6 đã bỏ `.carousel-caption`): `.carousel-item.position-relative` chứa `div.position-absolute.bottom-0.start-50.translate-middle-x.mb-12.bg-black.bg-opacity-50.fg-white.text-center.rounded.px-7.py-3` gồm `h5` và `p.mb-0`.
- Hàng điều khiển phủ trên ảnh `.carousel-overlay-controls` gồm theo thứ tự: nút lùi (`data-bs-slide="prev"`), thanh chỉ mục `.carousel-indicators` 3 nút (`data-bs-slide-to="0"`, `"1"`, `"2"`), nút tiến (`data-bs-slide="next"`), kèm chữ ẩn "Trước" / "Tiếp" cho trình đọc màn hình.
- Thanh chuyển đổi 3 Tab `ul.nav.nav-pills` đặt trong `div.d-flex.justify-content-center.mt-9` để căn giữa dưới Carousel. Mỗi nút `button.nav-link` dùng `data-bs-toggle="tab"` và `data-bs-target`: Giới thiệu (`#t1`, mặc định `.active`), Lịch trình (`#t2`), Chi phí (`#t3`).
- Khung nội dung `div.tab-content.bg-body.border.p-7.mt-5.rounded.shadow-sm` chứa 3 `div.tab-pane`; `#t1` có thêm `.show.active`. Ở v6 mỗi `.tab-pane` tự mờ dần khi hiện, không cần lớp `.fade`.
- Muốn trình chiếu tự chạy khi mở trang, thêm `data-bs-autoplay="true"` vào `#trinh` (v6 thay cho `data-bs-ride`).

Lưu ý: cần kết nối Internet để tải Bootstrap từ CDN jsDelivr.

## Installation

Không cần cài phần mềm nào, chỉ cần một trình duyệt web (Chrome, Edge, Firefox...) và kết nối Internet.

```bash
git clone https://github.com/ngtuanviet309-bot/cse122-2551261102.git
cd cse122-2551261102/ex28
```

## Usage

Mở tệp `index.html` bằng trình duyệt, bấm các nút mũi tên hoặc chấm chỉ mục để chuyển ảnh, bấm "Giới thiệu", "Lịch trình", "Chi phí" để chuyển tab.

Cấu trúc thư mục:

```
ex28/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    └── 3-thac-ban-gioc.jpg
```

## Author/Contact

- Họ và tên: Nguyễn Tuấn Việt
- Mã sinh viên: 2551261102
- Lớp: 67TTNT1
- Email: ngtuanviet309@gmail.com
