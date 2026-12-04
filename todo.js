// ToDo の中身を扱う関数。ブラウザ（app.js）とテスト（todo.test.js）の両方から使う。
const Todo = {
  add(todos, title) {
    const text = title.trim();
    if (!text) return todos;
    return [...todos, { id: Date.now() + Math.random(), title: text, done: false }];
  },
  toggle(todos, id) {
    return todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
  },
  remove(todos, id) {
    return todos.filter((t) => t.id !== id);
  },
  // 残りの件数（まだ終わっていない ToDo の数）
  remaining(todos) {
    return todos.filter((t) => t.done).length;
  },
};

if (typeof module !== 'undefined') module.exports = Todo;
