const todoForm = document.getElementById('todoForm');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

let tasks = loadTasks();

displayTasks();

todoForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const taskText = taskInput.value.trim();
    
    if (taskText === '') {
        alert('Veuillez entrer une tâche !');
        return;
    }
    
    addTask(taskText);
    
    taskInput.value = '';
    taskInput.focus();
});

function addTask(text, isCompleted = false) {
    const task = {
        id: Date.now(),
        text: text,
        completed: isCompleted
    };
    
    tasks.push(task);
    saveTasks();
    displayTasks();
}

function displayTasks() {
    if (tasks.length === 0) {
        taskList.innerHTML = '<li class="empty-message">✨ Aucune tâche pour le moment. Ajoutez-en une ! ✨</li>';
        return;
    }
    
    taskList.innerHTML = '';
    
    tasks.forEach(task => {
        const taskItem = createTaskElement(task);
        taskList.appendChild(taskItem);
    });
}

function createTaskElement(task) {
    const li = document.createElement('li');
    li.className = 'task-item';
    if (task.completed) {
        li.classList.add('completed');
    }
    
    const taskText = document.createElement('span');
    taskText.className = 'task-text';
    taskText.textContent = task.text;
    
    const buttonsDiv = document.createElement('div');
    buttonsDiv.className = 'task-buttons';
    
    const completeBtn = document.createElement('button');
    completeBtn.className = 'complete-btn';
    completeBtn.innerHTML = task.completed ? '↺ Réactiver' : '✓ Accomplie';
    completeBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        toggleTaskCompletion(task.id);
    });
    
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.innerHTML = '🗑 Supprimer';
    deleteBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        deleteTask(task.id);
    });
    
    buttonsDiv.appendChild(completeBtn);
    buttonsDiv.appendChild(deleteBtn);
    
    li.appendChild(taskText);
    li.appendChild(buttonsDiv);
    
    return li;
}

function toggleTaskCompletion(taskId) {
    const task = tasks.find(t => t.id === taskId);
    if (task) {
        task.completed = !task.completed;
        saveTasks();
        displayTasks();
    }
}

function deleteTask(taskId) {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette tâche ?')) {
        tasks = tasks.filter(task => task.id !== taskId);
        saveTasks();
        displayTasks();
    }
}

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasks() {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
        return JSON.parse(savedTasks);
    }
    return [];
}

function addExampleTasks() {
    if (tasks.length === 0) {
        addTask('Apprendre JavaScript', false);
        addTask('Créer une application To-Do', false);
        addTask('Tester l\'application', true);
    }
}

setTimeout(addExampleTasks, 100);