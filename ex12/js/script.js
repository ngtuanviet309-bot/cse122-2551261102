// Ứng dụng In lịch tờ theo Ngày - Tháng - Năm
(function () {
  'use strict';

  const form = document.getElementById('form-lich');
  const result = document.getElementById('ket-qua');
  const greeting = document.getElementById('loi-chao');
  const message = document.getElementById('thong-bao');
  const dayInput = document.getElementById('input-day');
  const monthInput = document.getElementById('input-month');
  const yearInput = document.getElementById('input-year');

  // Bộ định dạng bản địa tiếng Việt: lấy tên thứ trong tuần
  const weekdayFormat = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' });

  // Lời chào theo giờ thực tế của máy tính
  function getGreeting(hour) {
    if (hour < 12) {
      return 'Chào buổi sáng!';
    }
    if (hour < 18) {
      return 'Chào buổi chiều!';
    }
    return 'Chào buổi tối!';
  }

  function updateGreeting() {
    greeting.textContent = getGreeting(new Date().getHours());
  }

  // Tạo đối tượng Date từ (năm, tháng, ngày); trả về null nếu ngày không tồn tại
  function buildDate(year, month, day) {
    const date = new Date(year, month - 1, day);
    const valid =
      date.getFullYear() === year &&
      date.getMonth() === month - 1 &&
      date.getDate() === day;
    return valid ? date : null;
  }

  function getWeekdayName(date) {
    const name = weekdayFormat.format(date);
    return name.charAt(0).toUpperCase() + name.slice(1);
  }

  // Cập nhật tờ lịch
  function renderCalendar(date) {
    result.querySelector('.nam').textContent = date.getFullYear();
    result.querySelector('.thang').textContent = 'Tháng ' + (date.getMonth() + 1);
    result.querySelector('.ngay').textContent = date.getDate();
    result.querySelector('.thu').textContent = getWeekdayName(date);
  }

  // Xử lý sự kiện submit: chặn tải lại trang
  form.addEventListener('submit', function (event) {
    event.preventDefault();

    const day = parseInt(dayInput.value, 10);
    const month = parseInt(monthInput.value, 10);
    const year = parseInt(yearInput.value, 10);

    const date =
      Number.isInteger(day) && Number.isInteger(month) && Number.isInteger(year)
        ? buildDate(year, month, day)
        : null;

    if (!date) {
      message.textContent = 'Ngày không hợp lệ. Vui lòng kiểm tra lại Ngày, Tháng, Năm.';
      return;
    }

    message.textContent = '';
    renderCalendar(date);
    updateGreeting();
  });

  // Khi mở trang: hiển thị ngày hôm nay
  const today = new Date();
  dayInput.value = today.getDate();
  monthInput.value = today.getMonth() + 1;
  yearInput.value = today.getFullYear();
  renderCalendar(today);
  updateGreeting();
})();
