// Ứng dụng Quản lý danh sách việc cần làm (To-do List)
// Quản lý mảng trạng thái công việc, thao tác DOM thêm / xoá / bật-tắt hoàn thành,
// tự động đếm số việc chưa hoàn thành.
(function () {
  'use strict';

  const form = document.querySelector('.thanh-nhap');
  const input = document.getElementById('task-input');
  const list = document.querySelector('.todo-list');
  const footer = document.querySelector('.chan-trang');

  // Mảng trạng thái: mỗi công việc có id, tên và trạng thái hoàn thành (done)
  const todos = [
    { id: 1, text: 'Đọc chương HTML5 cơ bản', done: true },
    { id: 2, text: 'Làm bài tập CSS Grid', done: false },
    { id: 3, text: 'Quay video OBS nộp bài', done: false }
  ];
  let nextId = 4;

  // Tạo một dòng <li> cho một công việc (dùng textContent để tránh chèn mã HTML)
  function createItem(todo) {
    const li = document.createElement('li');
    li.dataset.id = todo.id;
    if (todo.done) {
      li.classList.add('done');
    }

    const box = document.createElement('button');
    box.type = 'button';
    box.className = 'o-kiem';
    box.setAttribute('role', 'checkbox');
    box.setAttribute('aria-checked', String(todo.done));
    box.setAttribute('aria-label', 'Đánh dấu hoàn thành: ' + todo.text);

    const name = document.createElement('span');
    name.className = 'ten-viec';
    name.textContent = todo.text;

    const removeButton = document.createElement('button');
    removeButton.type = 'button';
    removeButton.className = 'nut-xoa';
    removeButton.textContent = 'Xoá';
    removeButton.setAttribute('aria-label', 'Xoá công việc: ' + todo.text);

    li.append(box, name, removeButton);
    return li;
  }

  // Vẽ lại danh sách từ mảng trạng thái và cập nhật chân danh sách
  function render() {
    list.textContent = '';

    if (todos.length === 0) {
      const empty = document.createElement('li');
      empty.className = 'trong';
      empty.textContent = 'Chưa có công việc nào. Hãy thêm việc mới!';
      list.appendChild(empty);
    } else {
      todos.forEach(function (todo) {
        list.appendChild(createItem(todo));
      });
    }

    const remaining = todos.filter(function (todo) {
      return !todo.done;
    }).length;
    footer.textContent = 'Còn ' + remaining + ' việc chưa hoàn thành';
  }

  function addTodo(text) {
    todos.push({ id: nextId++, text: text, done: false });
    render();
  }

  function removeTodo(id) {
    const index = todos.findIndex(function (todo) {
      return todo.id === id;
    });
    if (index !== -1) {
      todos.splice(index, 1);
    }
    render();
  }

  function toggleTodo(id) {
    const todo = todos.find(function (item) {
      return item.id === id;
    });
    if (todo) {
      todo.done = !todo.done;
    }
    render();
  }

  // Thêm công việc: nút "Thêm" hoặc phím Enter (cùng kích hoạt sự kiện submit)
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    const text = input.value.trim();
    if (text === '') {
      input.focus();
      return;
    }
    addTodo(text);
    input.value = '';
    input.focus();
  });

  // Bấm vào dòng hoặc ô vuông: đổi trạng thái; bấm "Xoá": xoá công việc
  list.addEventListener('click', function (event) {
    const li = event.target.closest('li[data-id]');
    if (!li) {
      return;
    }
    const id = Number(li.dataset.id);
    const boxHadFocus = document.activeElement && document.activeElement.classList.contains('o-kiem');

    if (event.target.closest('.nut-xoa')) {
      removeTodo(id);
    } else {
      toggleTodo(id);
      if (boxHadFocus) {
        // giữ lại tiêu điểm bàn phím sau khi vẽ lại danh sách
        const newBox = list.querySelector('li[data-id="' + id + '"] .o-kiem');
        if (newBox) {
          newBox.focus();
        }
      }
    }
  });

  render();
})();
