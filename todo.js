window.onload = function() { 
    // Загрузка задач из localStorage при загрузке страницы
    loadTasks();
    
    document.querySelector('#push').onclick = function() {
        addTask();
    }
    
    // Добавление задачи по нажатию Enter
    document.querySelector('#newtask input').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addTask();
        }
    });
    
    function addTask() {
        const taskInput = document.querySelector('#newtask input');
        
        if (taskInput.value.length === 0) {
            alert("Пожалуйста, введите описание задачи!");
            taskInput.focus();
            return;
        }
        
        // Создание элемента задачи
        const taskDiv = document.createElement('div');
        taskDiv.className = 'task';
        taskDiv.innerHTML = `
            <span id="taskname">${taskInput.value}</span>
            <button class="delete" title="Удалить задачу"></button>
        `;
        
        document.querySelector('#tasks').appendChild(taskDiv);
        
        // Добавление обработчика удаления
        taskDiv.querySelector('.delete').onclick = function() {
            this.parentElement.remove();
            saveTasks();
        }
        
        // Добавление обработчика выполнения задачи
        taskDiv.querySelector('span').onclick = function() {
            this.classList.toggle('completed');
            saveTasks();
        }
        
        // Очистка поля ввода и сохранение
        taskInput.value = '';
        saveTasks();
        taskInput.focus();
    }
    
    // Сохранение задач в localStorage
    function saveTasks() {
        const tasks = [];
        document.querySelectorAll('#tasks .task span').forEach(taskSpan => {
            tasks.push({
                text: taskSpan.textContent,
                completed: taskSpan.classList.contains('completed')
            });
        });
        localStorage.setItem('todoTasks', JSON.stringify(tasks));
    }
    
    // Загрузка задач из localStorage
    function loadTasks() {
        const savedTasks = localStorage.getItem('todoTasks');
        if (savedTasks) {
            const tasks = JSON.parse(savedTasks);
            tasks.forEach(taskData => {
                const taskDiv = document.createElement('div');
                taskDiv.className = 'task';
                taskDiv.innerHTML = `
                    <span id="taskname" class="${taskData.completed ? 'completed' : ''}">${taskData.text}</span>
                    <button class="delete" title="Удалить задачу"></button>
                `;
                
                document.querySelector('#tasks').appendChild(taskDiv);
                
                // Добавление обработчиков
                taskDiv.querySelector('.delete').onclick = function() {
                    this.parentElement.remove();
                    saveTasks();
                }
                
                taskDiv.querySelector('span').onclick = function() {
                    this.classList.toggle('completed');
                    saveTasks();
                }
            });
        }
    }
}

// Добавляем стиль для выполненных задач
const style = document.createElement('style');
style.textContent = `
    .completed {
        text-decoration: line-through;
        color: #95a5a6 !important;
        opacity: 0.7;
    }
`;
document.head.appendChild(style);