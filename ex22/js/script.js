// Chuyển đổi giao diện Sáng / Tối: nút gạt thêm/bỏ class "toi" trên <body>
(function () {
  'use strict';

  const STORAGE_KEY = 'ex22-theme';
  const body = document.body;
  const toggle = document.getElementById('theme-toggle');
  const note = document.getElementById('mode-note');

  // Áp dụng chế độ Tối hoặc Sáng và cập nhật nút gạt, ghi chú
  function setDark(isDark) {
    body.classList.toggle('toi', isDark);
    toggle.setAttribute('aria-checked', String(isDark));
    toggle.setAttribute('aria-label', isDark ? 'Tắt chế độ tối' : 'Bật chế độ tối');
    note.textContent = isDark
      ? 'Đây là giao diện ở chế độ TỐI (đang bật).'
      : 'Đây là giao diện ở chế độ SÁNG (đang bật).';
  }

  // Ghi nhớ lựa chọn của người dùng (nếu trình duyệt cho phép)
  function save(isDark) {
    try {
      localStorage.setItem(STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch (error) {
      // bỏ qua nếu không lưu được
    }
  }

  // Mặc định mở trang ở chế độ Tối (giống giao diện mục tiêu của đề);
  // nếu người dùng đã chọn trước đó thì dùng lại lựa chọn đã lưu
  function load() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved === null ? true : saved === 'dark';
    } catch (error) {
      return true;
    }
  }

  toggle.addEventListener('click', function () {
    const isDark = !body.classList.contains('toi');
    setDark(isDark);
    save(isDark);
  });

  setDark(load());
})();
