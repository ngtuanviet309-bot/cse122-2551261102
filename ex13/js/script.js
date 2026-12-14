// Đồng hồ số điện tử thời gian thực (setInterval)
(function () {
  'use strict';

  const hourTens = document.getElementById('hour-tens');
  const hourOnes = document.getElementById('hour-ones');
  const minuteTens = document.getElementById('minute-tens');
  const minuteOnes = document.getElementById('minute-ones');
  const secondTens = document.getElementById('second-tens');
  const secondOnes = document.getElementById('second-ones');
  const greeting = document.getElementById('greeting');

  // Gán ảnh số 00.gif ... 09.gif cho một thẻ <img>
  function setDigit(img, value) {
    const src = 'images/0' + value + '.gif';
    if (img.getAttribute('src') !== src) {
      img.setAttribute('src', src);
    }
    img.alt = String(value);
  }

  // Tách số n (0-59) thành chữ số hàng chục và hàng đơn vị
  function setTwoDigits(tensImg, onesImg, n) {
    setDigit(tensImg, Math.floor(n / 10));
    setDigit(onesImg, n % 10);
  }

  // Lời chào theo giờ hệ thống
  function getGreeting(hour) {
    if (hour < 12) {
      return 'Chào buổi sáng';
    }
    if (hour < 18) {
      return 'Chào buổi chiều';
    }
    return 'Chào buổi tối';
  }

  // Cập nhật đồng hồ và lời chào
  function capNhat() {
    const now = new Date();
    const hours = now.getHours();

    setTwoDigits(hourTens, hourOnes, hours);
    setTwoDigits(minuteTens, minuteOnes, now.getMinutes());
    setTwoDigits(secondTens, secondOnes, now.getSeconds());
    greeting.textContent = getGreeting(hours);
  }

  capNhat();                 // hiển thị ngay khi mở trang
  setInterval(capNhat, 1000); // tự nhảy mỗi giây
})();
