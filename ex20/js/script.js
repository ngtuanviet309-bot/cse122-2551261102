// Phòng thí nghiệm hiệu ứng ảnh: bấm nút để đổi hiệu ứng cho ảnh
(function () {
  'use strict';

  const image = document.getElementById('demo-image');
  const buttonBar = document.querySelector('.thanh-nut');
  const buttons = buttonBar.querySelectorAll('button');

  // Chọn hiệu ứng: đổi lớp CSS của ảnh và làm sáng nút tương ứng
  function applyEffect(name) {
    image.className = 'fx-' + name;

    buttons.forEach(function (button) {
      const selected = button.dataset.effect === name;
      button.classList.toggle('active', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
  }

  buttonBar.addEventListener('click', function (event) {
    const button = event.target.closest('button');
    if (button) {
      applyEffect(button.dataset.effect);
    }
  });

  applyEffect('gray'); // mặc định chọn Gray (grayscale(1))
})();
