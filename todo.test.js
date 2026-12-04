const test = require('node:test');
const assert = require('node:assert');
const Todo = require('./todo.js');

test('追加すると 1 件増える', () => {
  const todos = Todo.add([], '牛乳を買う');
  assert.strictEqual(todos.length, 1);
  assert.strictEqual(todos[0].title, '牛乳を買う');
});

test('空の文字は追加しない', () => {
  assert.strictEqual(Todo.add([], '   ').length, 0);
});

test('残りの件数は、終わっていない ToDo の数', () => {
  let todos = Todo.add([], 'A');
  todos = Todo.add(todos, 'B');
  todos = Todo.add(todos, 'C');
  todos = Todo.toggle(todos, todos[0].id);
  assert.strictEqual(Todo.remaining(todos), 2);
});
