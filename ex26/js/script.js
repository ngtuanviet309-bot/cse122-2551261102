// Xử lý biểu mẫu đăng ký CLB: kiểm tra dữ liệu và hiển thị hộp kết quả
(function () {
  'use strict';

  const form = document.getElementById('frmClb');
  const result = document.getElementById('ketQua');
  const nameInput = document.getElementById('hoTen');
  const idInput = document.getElementById('maSv');

  // Xóa thông báo lỗi tùy chỉnh khi người dùng gõ lại
  [nameInput, idInput].forEach(function (input) {
    input.addEventListener('input', function () {
      input.setCustomValidity('');
    });
  });

  // Chặn nhập chỉ toàn khoảng trắng cho ô bắt buộc
  function checkBlank(input, message) {
    if (input.value.trim() === '') {
      input.setCustomValidity(message);
      return false;
    }
    input.setCustomValidity('');
    return true;
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault(); // chặn tải lại trang

    checkBlank(nameInput, 'Vui lòng nhập họ và tên.');
    checkBlank(idInput, 'Vui lòng nhập mã sinh viên.');

    // Kiểm tra các trường bắt buộc
    if (!form.checkValidity()) {
      form.reportValidity();
      result.classList.add('d-none');
      return;
    }

    const fullName = nameInput.value.trim();
    const studentId = idInput.value.trim();
    const className = document.getElementById('lop').value;
    const skill = form.querySelector('input[name="kn"]:checked').value;

    result.textContent =
      'Đăng ký thành công: ' + fullName + ' (' + studentId + ' - ' + className + ') | Kỹ năng: ' + skill;
    result.classList.remove('d-none'); // hiện thông báo
  });

  // Nhấn "Nhập lại": ẩn lại hộp thông báo
  form.addEventListener('reset', function () {
    result.classList.add('d-none');
    result.textContent = '';
    nameInput.setCustomValidity('');
    idInput.setCustomValidity('');
  });
})();
