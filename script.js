let todos =  JSON.parse(localStorage.getItem('todos')) || [];

const todoList = document.getElementById('todoList');
const newTodoInput = document.getElementById('newTodoInput');
const addTodoBtn = document.getElementById('addTodoBtn');
const searchInput = document.getElementById('searchInput');

// Event listeners
addTodoBtn.addEventListener('click', onAddTodo );
searchInput.addEventListener('input', onSearchTodo);

// Add new todo
function onAddTodo() {
  const label = newTodoInput.value.trim();
  if (!label) return;

  const newTodo = {
    id: Date.now(),
    label: label,
    isCompleted: false
  };

  todos.push(newTodo);
  newTodoInput.value = '';
  saveTodos();
  renderTodos();
}


// Search todos
function onSearchTodo(e) {
  const query = e.target.value.toLowerCase();
  const filtered = todos.filter(t => t.label.toLowerCase().includes(query));
  renderTodos(filtered);
}

// Delete todo
function onDeleteTodo(id) {
  todos = todos.filter(t => t.id !== id);
  saveTodos();
  renderTodos();
}

// Toggle complete status
function onChangeStatusTodo(id) {
  todos = todos.map(t => t.id === id ? {...t, isCompleted: !t.isCompleted} : t);
  saveTodos();
  renderTodos();
}

function saveTodos() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

// Render todos
function renderTodos(list = todos) {
  todoList.innerHTML = '';
  list.forEach(todo => {
    const div = document.createElement('div');
    div.className = 'todo-item';
    div.innerHTML = `
      <span style="text-decoration:${todo.isCompleted ? 'line-through' : 'none'}">${todo.label}</span>
      <div>
        <input type="checkbox" ${todo.isCompleted ? 'checked' : ''} onchange="onChangeStatusTodo(${todo.id})">
        <button onclick="onDeleteTodo(${todo.id})">Delete</button>
      </div>
    `;
    todoList.appendChild(div);
  });
 
}




