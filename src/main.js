const STORAGE_KEY = 'my-project-todos';

let todos = load();
let filter = 'all';

const form = document.getElementById('new-todo');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const count = document.getElementById('count');
const clearDone = document.getElementById('clear-done');
const filterButtons = document.querySelectorAll('.filters button');

function load() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];
  } catch {
    return [];
  }
}

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function render() {
  const visible = todos.filter((t) =>
    filter === 'all' ? true : filter === 'done' ? t.done : !t.done
  );

  list.replaceChildren(
    ...visible.map((todo) => {
      const li = document.createElement('li');
      li.className = todo.done ? 'done' : '';

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.checked = todo.done;
      checkbox.setAttribute('aria-label', `${todo.text} 완료`);
      checkbox.addEventListener('change', () => {
        todo.done = checkbox.checked;
        update();
      });

      const text = document.createElement('span');
      text.textContent = todo.text;

      const remove = document.createElement('button');
      remove.className = 'remove';
      remove.textContent = '×';
      remove.setAttribute('aria-label', `${todo.text} 삭제`);
      remove.addEventListener('click', () => {
        todos = todos.filter((t) => t.id !== todo.id);
        update();
      });

      li.append(checkbox, text, remove);
      return li;
    })
  );

  if (visible.length === 0) {
    const empty = document.createElement('li');
    empty.className = 'empty';
    empty.textContent = '할 일이 없습니다';
    list.append(empty);
  }

  const left = todos.filter((t) => !t.done).length;
  count.textContent = `남은 할 일 ${left}개`;
  clearDone.hidden = !todos.some((t) => t.done);
  filterButtons.forEach((b) => b.classList.toggle('active', b.dataset.filter === filter));
}

function update() {
  save();
  render();
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  todos.push({ id: crypto.randomUUID(), text, done: false });
  input.value = '';
  update();
});

filterButtons.forEach((b) =>
  b.addEventListener('click', () => {
    filter = b.dataset.filter;
    render();
  })
);

clearDone.addEventListener('click', () => {
  todos = todos.filter((t) => !t.done);
  update();
});

render();
