let todos = [];

const form = document.getElementById('form');
const input = document.getElementById('title');
const list = document.getElementById('list');
const count = document.getElementById('count');

function render() {
  list.innerHTML = '';
  for (const t of todos) {
    const li = document.createElement('li');
    const check = document.createElement('input');
    check.type = 'checkbox';
    check.checked = t.done;
    check.addEventListener('change', () => { todos = Todo.toggle(todos, t.id); render(); });
    const label = document.createElement('span');
    label.textContent = t.title;
    if (t.done) label.className = 'done';
    const del = document.createElement('button');
    del.textContent = '削除';
    del.addEventListener('click', () => { todos = Todo.remove(todos, t.id); render(); });
    li.append(check, label, del);
    list.append(li);
  }
  count.textContent = `残り ${Todo.remaining(todos)} 件`;
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  todos = Todo.add(todos, input.value);
  input.value = '';
  render();
});

render();
