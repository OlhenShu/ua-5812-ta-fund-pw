const STORAGE_KEY = 'ua-5812-todos';

const composer = document.querySelector('#composer');
const newTodo = document.querySelector('#new-todo');
const board = document.querySelector('#board');
const list = document.querySelector('#todo-list');
const count = document.querySelector('#count');
const toggleAll = document.querySelector('#toggle-all');
const clearCompleted = document.querySelector('#clear-completed');
const template = document.querySelector('#todo-template');
const filterLinks = [...document.querySelectorAll('.filters a')];

let todos = loadTodos();
let filter = readFilter();

composer.addEventListener('submit', (event) => {
  event.preventDefault();
  addTodo(newTodo.value);
});

newTodo.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    event.preventDefault();
    addTodo(newTodo.value);
  }
});

toggleAll.addEventListener('change', () => {
  todos = todos.map((todo) => ({ ...todo, completed: toggleAll.checked }));
  persistAndRender();
});

clearCompleted.addEventListener('click', () => {
  todos = todos.filter((todo) => !todo.completed);
  persistAndRender();
});

window.addEventListener('hashchange', () => {
  filter = readFilter();
  render();
});

function addTodo(rawTitle) {
  const title = rawTitle.trim();
  if (!title) {
    return;
  }

  todos = [
    ...todos,
    {
      id: crypto.randomUUID(),
      title,
      completed: false,
    },
  ];
  newTodo.value = '';
  persistAndRender();
}

function persistAndRender() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  render();
}

function loadTodos() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    return Array.isArray(stored) ? stored : [];
  } catch {
    return [];
  }
}

function readFilter() {
  const hash = window.location.hash.replace('#/', '') || 'all';
  return hash === 'active' || hash === 'completed' ? hash : 'all';
}

function visibleTodos() {
  if (filter === 'active') {
    return todos.filter((todo) => !todo.completed);
  }
  if (filter === 'completed') {
    return todos.filter((todo) => todo.completed);
  }
  return todos;
}

function render() {
  const remaining = todos.filter((todo) => !todo.completed).length;
  const completedCount = todos.length - remaining;
  const shown = visibleTodos();

  board.hidden = todos.length === 0;
  count.textContent = remaining === 1 ? '1 item left' : `${remaining} items left`;
  toggleAll.checked = todos.length > 0 && remaining === 0;
  clearCompleted.hidden = completedCount === 0;

  for (const link of filterLinks) {
    link.classList.toggle('selected', link.dataset.filter === filter);
  }

  list.replaceChildren(...shown.map(renderTodo));
}

function renderTodo(todo) {
  const item = template.content.firstElementChild.cloneNode(true);
  const checkbox = item.querySelector('.toggle');
  const title = item.querySelector('[data-testid="todo-title"]');
  const destroy = item.querySelector('.destroy');
  const edit = item.querySelector('.edit');

  item.dataset.id = todo.id;
  item.classList.toggle('completed', todo.completed);
  checkbox.checked = todo.completed;
  checkbox.setAttribute('aria-label', todo.title);
  title.textContent = todo.title;
  edit.value = todo.title;

  checkbox.addEventListener('change', () => {
    todos = todos.map((entry) =>
      entry.id === todo.id ? { ...entry, completed: checkbox.checked } : entry,
    );
    persistAndRender();
  });

  destroy.addEventListener('click', () => {
    todos = todos.filter((entry) => entry.id !== todo.id);
    persistAndRender();
  });

  title.addEventListener('dblclick', () => {
    item.classList.add('editing');
    edit.focus();
    edit.select();
  });

  const finishEdit = (save) => {
    if (!item.classList.contains('editing')) {
      return;
    }
    item.classList.remove('editing');
    if (!save) {
      edit.value = todo.title;
      return;
    }
    const nextTitle = edit.value.trim();
    todos = nextTitle
      ? todos.map((entry) => (entry.id === todo.id ? { ...entry, title: nextTitle } : entry))
      : todos.filter((entry) => entry.id !== todo.id);
    persistAndRender();
  };

  edit.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      finishEdit(true);
    }
    if (event.key === 'Escape') {
      finishEdit(false);
    }
  });
  edit.addEventListener('blur', () => finishEdit(true));

  return item;
}

render();
