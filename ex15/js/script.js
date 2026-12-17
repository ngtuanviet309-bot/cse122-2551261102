// Máy tính bỏ túi đơn giản (Calculator)
// Tính biểu thức bằng bộ phân tích riêng, KHÔNG dùng eval().
(function () {
  'use strict';

  const phepTinh = document.querySelector('.phep-tinh');
  const ketQua = document.querySelector('.ket-qua');
  const keypad = document.querySelector('.keypad');

  const OPERATORS = ['+', '−', '×', '÷', '%'];

  let expression = '';       // biểu thức đang nhập (ví dụ "12+8×3")
  let preview = '0';         // kết quả hiển thị ở dòng dưới
  let shownExpression = null; // dòng trên sau khi bấm "=" (ví dụ "12 + 8 × 3 =")
  let justEvaluated = false;
  let errorMessage = '';

  /* ---------- 1. Tính giá trị biểu thức an toàn ---------- */

  // Tách chuỗi thành các token: số, toán tử, dấu ngoặc
  function tokenize(text) {
    const tokens = [];
    let i = 0;
    while (i < text.length) {
      const ch = text[i];
      if (/[0-9.]/.test(ch)) {
        let num = '';
        while (i < text.length && /[0-9.]/.test(text[i])) {
          num += text[i];
          i++;
        }
        if (num === '.' || (num.match(/\./g) || []).length > 1) {
          throw new Error('Số không hợp lệ');
        }
        tokens.push({ type: 'num', value: parseFloat(num) });
      } else if ('+−×÷%()'.includes(ch)) {
        tokens.push({ type: ch });
        i++;
      } else {
        throw new Error('Ký tự không hợp lệ');
      }
    }
    return tokens;
  }

  // Bộ phân tích đệ quy: biểu thức -> số hạng -> thừa số
  function evaluate(text) {
    const tokens = tokenize(text);
    let pos = 0;

    function peek() {
      return pos < tokens.length ? tokens[pos].type : null;
    }

    function parseExpression() {
      let value = parseTerm();
      while (peek() === '+' || peek() === '−') {
        const op = tokens[pos++].type;
        const right = parseTerm();
        value = op === '+' ? value + right : value - right;
      }
      return value;
    }

    function parseTerm() {
      let value = parseUnary();
      while (peek() === '×' || peek() === '÷' || peek() === '%' || peek() === '(') {
        if (peek() === '(') {      // nhân ngầm: 2(3+4)
          value *= parsePrimary();
          continue;
        }
        const op = tokens[pos++].type;
        const right = parseUnary();
        if (op === '×') {
          value *= right;
        } else if (right === 0) {
          throw new Error('Không chia được cho 0');
        } else {
          value = op === '÷' ? value / right : value % right;
        }
      }
      return value;
    }

    function parseUnary() {
      if (peek() === '+') {
        pos++;
        return parseUnary();
      }
      if (peek() === '−') {
        pos++;
        return -parseUnary();
      }
      return parsePrimary();
    }

    function parsePrimary() {
      const token = tokens[pos];
      if (!token) {
        throw new Error('Biểu thức chưa hoàn chỉnh');
      }
      if (token.type === 'num') {
        pos++;
        return token.value;
      }
      if (token.type === '(') {
        pos++;
        const value = parseExpression();
        if (peek() !== ')') {
          throw new Error('Thiếu dấu đóng ngoặc');
        }
        pos++;
        return value;
      }
      throw new Error('Biểu thức không hợp lệ');
    }

    const result = parseExpression();
    if (pos < tokens.length) {
      throw new Error('Biểu thức không hợp lệ');
    }
    if (!Number.isFinite(result)) {
      throw new Error('Kết quả không hợp lệ');
    }
    return result;
  }

  // Làm tròn 12 chữ số có nghĩa để tránh lỗi số thực (0.1 + 0.2)
  function formatNumber(value) {
    const text = String(parseFloat(value.toPrecision(12)));
    if (text.includes('e')) {
      throw new Error('Số quá lớn hoặc quá nhỏ');
    }
    return text.replace('-', '−');
  }

  function countChar(text, ch) {
    return text.split(ch).length - 1;
  }

  // Đóng các dấu ngoặc còn thiếu và bỏ toán tử thừa ở cuối trước khi tính
  function prepare(text) {
    let result = text.replace(/[+−×÷%.]+$/, '');
    const missing = countChar(result, '(') - countChar(result, ')');
    if (missing > 0) {
      result += ')'.repeat(missing);
    }
    return result;
  }

  // Tính thử để hiển thị kết quả tạm; trả về null nếu chưa tính được
  function tryEvaluate(text) {
    const prepared = prepare(text);
    if (prepared === '' || countChar(prepared, ')') > countChar(prepared, '(')) {
      return null;
    }
    try {
      return formatNumber(evaluate(prepared));
    } catch (error) {
      return null;
    }
  }

  /* ---------- 2. Hiển thị ---------- */

  // Thêm khoảng trắng quanh toán tử hai ngôi: "12+8×3" -> "12 + 8 × 3"
  function formatExpression(text) {
    let out = '';
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      const prev = text[i - 1];
      if (OPERATORS.includes(ch) && prev !== undefined && /[0-9.)]/.test(prev)) {
        out += ' ' + ch + ' ';
      } else {
        out += ch;
      }
    }
    return out;
  }

  function render() {
    if (errorMessage) {
      phepTinh.textContent = errorMessage;
      ketQua.textContent = 'Lỗi';
      return;
    }
    const line = shownExpression !== null ? shownExpression : formatExpression(expression);
    phepTinh.textContent = line || '\u00A0';
    ketQua.textContent = preview;
  }

  function refresh() {
    if (!errorMessage && !justEvaluated) {
      if (expression === '') {
        preview = '0';
      } else {
        const value = tryEvaluate(expression);
        if (value !== null) {
          preview = value;
        }
      }
    }
    render();
  }

  /* ---------- 3. Xử lý nhập liệu ---------- */

  function clearAll() {
    expression = '';
    preview = '0';
    shownExpression = null;
    justEvaluated = false;
    errorMessage = '';
  }

  // Bắt đầu nhập mới sau khi đã tính xong hoặc đang báo lỗi
  function startFresh() {
    if (errorMessage) {
      clearAll();
    } else if (justEvaluated) {
      expression = '';
      shownExpression = null;
      justEvaluated = false;
    }
  }

  // Số đang nhập ở cuối biểu thức (ví dụ "12+3.5" -> "3.5")
  function currentNumber() {
    const match = expression.match(/[0-9]*\.?[0-9]*$/);
    return match ? match[0] : '';
  }

  function inputDigit(digit) {
    startFresh();
    const token = currentNumber();
    if (token === '0') {
      expression = expression.slice(0, -1); // tránh số 0 đứng đầu: 05 -> 5
    } else if (expression.endsWith(')')) {
      expression += '×';
    }
    expression += digit;
  }

  function inputDot() {
    startFresh();
    const token = currentNumber();
    if (token.includes('.')) {
      return;
    }
    if (token === '') {
      if (expression.endsWith(')')) {
        expression += '×';
      }
      expression += '0.';
    } else {
      expression += '.';
    }
  }

  function inputOperator(op) {
    if (errorMessage) {
      clearAll();
    }
    if (justEvaluated) {
      shownExpression = null;
      justEvaluated = false;
    }
    if (expression === '') {
      if (op === '−') {
        expression = '−'; // dấu âm đứng đầu
      }
      return;
    }
    if (expression.endsWith('.')) {
      expression = expression.slice(0, -1);
    }
    const last = expression.slice(-1);
    if (last === '(') {
      if (op === '−') {
        expression += '−';
      }
      return;
    }
    if (OPERATORS.includes(last)) {
      const before = expression.slice(-2, -1);
      if (before === '' || before === '(') {
        return; // đang là dấu âm đơn, không thay bằng toán tử khác
      }
      expression = expression.replace(/[+−×÷%]+$/, '') + op;
      return;
    }
    expression += op;
  }

  function endsWithValue() {
    return /[0-9.)]$/.test(expression);
  }

  function inputOpen() {
    startFresh();
    expression += endsWithValue() ? '×(' : '(';
  }

  function inputClose() {
    if (errorMessage) {
      return;
    }
    if (justEvaluated) {
      return;
    }
    const open = countChar(expression, '(');
    const close = countChar(expression, ')');
    if (open > close && endsWithValue()) {
      expression += ')';
    }
  }

  // Nút "( )": tự chọn mở hoặc đóng ngoặc
  function inputParen() {
    if (errorMessage || justEvaluated) {
      startFresh();
    }
    const open = countChar(expression, '(');
    const close = countChar(expression, ')');
    if (open > close && endsWithValue()) {
      expression += ')';
    } else {
      expression += endsWithValue() ? '×(' : '(';
    }
  }

  function backspace() {
    if (errorMessage) {
      clearAll();
      return;
    }
    shownExpression = null;
    justEvaluated = false;
    expression = expression.slice(0, -1);
  }

  function equals() {
    if (errorMessage || expression === '') {
      return;
    }
    const prepared = prepare(expression);
    try {
      const result = formatNumber(evaluate(prepared));
      shownExpression = formatExpression(prepared) + ' =';
      expression = result;
      preview = result;
      justEvaluated = true;
    } catch (error) {
      errorMessage = error.message;
    }
  }

  /* ---------- 4. Sự kiện ---------- */

  // Bấm nút trên màn hình
  keypad.addEventListener('click', function (event) {
    const button = event.target.closest('button');
    if (!button) {
      return;
    }
    const action = button.dataset.action;
    const value = button.dataset.value;

    if (action === 'clear') {
      clearAll();
    } else if (action === 'equals') {
      equals();
    } else if (action === 'paren') {
      inputParen();
    } else if (OPERATORS.includes(value)) {
      inputOperator(value);
    } else if (value === '.') {
      inputDot();
    } else {
      inputDigit(value);
    }
    refresh();
  });

  // Tìm nút tương ứng với phím để tạo hiệu ứng nhấn
  function flashButton(selector) {
    const button = keypad.querySelector(selector);
    if (!button) {
      return;
    }
    button.classList.add('pressed');
    setTimeout(function () {
      button.classList.remove('pressed');
    }, 120);
  }

  // Lắng nghe sự kiện bấm phím trên bàn phím máy tính
  document.addEventListener('keydown', function (event) {
    if (event.ctrlKey || event.metaKey || event.altKey) {
      return;
    }
    const key = event.key;
    let selector = null;

    if (/^[0-9]$/.test(key)) {
      inputDigit(key);
      selector = '[data-value="' + key + '"]';
    } else if (key === '.' || key === ',') {
      inputDot();
      selector = '[data-value="."]';
    } else if (key === '+') {
      inputOperator('+');
      selector = '[data-value="+"]';
    } else if (key === '-') {
      inputOperator('−');
      selector = '[data-value="−"]';
    } else if (key === '*' || key === 'x' || key === 'X') {
      inputOperator('×');
      selector = '[data-value="×"]';
    } else if (key === '/') {
      inputOperator('÷');
      selector = '[data-value="÷"]';
    } else if (key === '%') {
      inputOperator('%');
      selector = '[data-value="%"]';
    } else if (key === '(') {
      inputOpen();
      selector = '[data-action="paren"]';
    } else if (key === ')') {
      inputClose();
      selector = '[data-action="paren"]';
    } else if (key === 'Enter' || key === '=') {
      equals();
      selector = '[data-action="equals"]';
    } else if (key === 'Backspace') {
      backspace();
    } else if (key === 'Escape' || key === 'Delete' || key === 'c' || key === 'C') {
      clearAll();
      selector = '[data-action="clear"]';
    } else {
      return; // phím khác: bỏ qua
    }

    event.preventDefault();
    if (selector) {
      flashButton(selector);
    }
    refresh();
  });

  refresh();
})();
