// Tempat penyimpanan data todo
let todos = [];

// Fungsi Menambahkan Todo
function addTodos() {
    const todoInput = document.getElementById('todo-input')
    const todoDate = document.getElementById('todo-date')
    const todoTime = document.getElementById('todo-time')

    if (todoInput.value === "") {
        alert("to-donya kosong oyyyy");
    } else if (todoDate.value === "") {
        alert("tanggalnya kosong nih");
    } else if (todoTime.value === "") {
        alert("masa gak ada jamnya?");
    } else {
        const newTodo ={
            task : todoInput.value,
            date : todoDate.value,
            time : todoTime.value
        }
        todos.push(newTodo);

       // console.log(todos)
    }

    todoInput.value = "";
    todoDate.value = "";
    todoTime.value = "";

    renderTodos();
}


// Fungsi Menambahkan Remove Date
function removeallTodos() {
    todos = [];
    renderTodos();
}

// Fungsi Filter dan Render Todos
function renderTodos(filteredTodos = todos) {
    const todoList = document.getElementById('todo-list');
    todoList.innerHTML = '';

    if (filteredTodos.length === 0) {
        todoList.innerHTML = `
            <tr>
                <td colspan="4" class="text-center py-12 text-gray-500 italic">
                    no todos available
                </td>
            </tr>
        `;
        return;
    }

    filteredTodos.forEach((todo, index) => {
        const row = document.createElement('tr');
        row.className = 'hover:bg-gray-800/50 transition-colors';
        row.innerHTML = `
            <td class="px-6 py-5 text-gray-400">${index + 1}</td>
            <td class="px-6 py-5 font-medium text-white">${todo.task}</td>
            <td class="px-6 py-5 text-gray-300">${todo.date || '-'}</td>
            <td class="px-6 py-5 text-gray-300">${todo.time || '-'}</td>
        `;
        todoList.appendChild(row);
    });
}

function showTodayOnly() {
    const today = new Date().toISOString().split('T')[0];
    const todayTodos = todos.filter(todo => todo.date === today);
    renderTodos(todayTodos);
}

window.onload = () => renderTodos();