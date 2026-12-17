// Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Client-side Validation)
(function () {
  'use strict';

  const form = document.getElementById('register-form');
  const successMessage = document.getElementById('success-msg');

  const nameInput = document.getElementById('full-name');
  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');
  const confirmInput = document.getElementById('confirm-password');

  // Biểu thức chính quy kiểm tra Email: tên@miền.đuôi (ví dụ an.nv@tlu.edu.vn)
  const EMAIL_PATTERN = /^[A-Za-z0-9._%+-]+@([A-Za-z0-9-]+\.)+[A-Za-z]{2,}$/;

  /* ---------- Các hàm kiểm tra: trả về chuỗi lý do lỗi, hoặc '' nếu hợp lệ ---------- */

  function checkName(value) {
    const name = value.trim();
    if (name === '') {
      return 'Họ và tên không được để trống';
    }
    if (name.length < 2) {
      return 'Họ và tên phải có ít nhất 2 ký tự';
    }
    return '';
  }

  function checkEmail(value) {
    const email = value.trim();
    if (email === '') {
      return 'Email không được để trống';
    }
    if (!email.includes('@')) {
      return 'Email không hợp lệ (thiếu @)';
    }
    if (email.endsWith('@') || email.split('@')[1] === '') {
      return 'Email không hợp lệ (thiếu tên miền)';
    }
    if (!EMAIL_PATTERN.test(email)) {
      return 'Email không hợp lệ (ví dụ: an.nv@tlu.edu.vn)';
    }
    return '';
  }

  function checkPassword(value) {
    if (value === '') {
      return 'Mật khẩu không được để trống';
    }
    if (value.length < 6) {
      return 'Mật khẩu phải có ít nhất 6 ký tự';
    }
    return '';
  }

  function checkConfirm(value) {
    if (value === '') {
      return 'Vui lòng nhập lại mật khẩu để xác nhận';
    }
    if (value !== passwordInput.value) {
      return 'Mật khẩu xác nhận không khớp';
    }
    return '';
  }

  // Danh sách các trường cần kiểm tra
  const fields = [
    { input: nameInput, check: checkName },
    { input: emailInput, check: checkEmail },
    { input: passwordInput, check: checkPassword },
    { input: confirmInput, check: checkConfirm }
  ];

  /* ---------- Hiển thị phản hồi trực quan ---------- */

  // Kiểm tra một trường và cập nhật giao diện; trả về true nếu hợp lệ
  function validateField(field) {
    const input = field.input;
    const message = document.getElementById(input.id + '-msg');
    const error = field.check(input.value);

    input.classList.remove('loi', 'ok');
    message.classList.remove('loi', 'ok');

    if (error) {
      input.classList.add('loi');
      message.classList.add('loi');
      message.textContent = '✗ ' + error;
      input.setAttribute('aria-invalid', 'true');
      return false;
    }

    input.classList.add('ok');
    message.classList.add('ok');
    message.textContent = '✓ Hợp lệ';
    input.setAttribute('aria-invalid', 'false');
    return true;
  }

  /* ---------- Sự kiện ---------- */

  // Kiểm tra ngay khi người dùng gõ hoặc sửa (input event)
  fields.forEach(function (field) {
    field.input.addEventListener('input', function () {
      successMessage.hidden = true;
      validateField(field);

      // Đổi mật khẩu thì phải kiểm tra lại ô xác nhận (nếu đã nhập)
      if (field.input === passwordInput && confirmInput.value !== '') {
        validateField(fields[3]);
      }
    });
  });

  // Kiểm tra toàn bộ khi bấm nút Đăng ký
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    successMessage.hidden = true;

    let firstInvalid = null;
    fields.forEach(function (field) {
      const valid = validateField(field);
      if (!valid && firstInvalid === null) {
        firstInvalid = field.input;
      }
    });

    if (firstInvalid) {
      firstInvalid.focus(); // đưa con trỏ tới ô lỗi đầu tiên
      return;
    }

    successMessage.hidden = false;
  });
})();
