// Data Awal: Memuat tugas dari Local Storage (penyimpanan browser)
let tasks = loadTasksFromLocalStorage();

// --- FUNGSI UTILITY ---

// Mengonversi tanggal ke format YYYY-MM-DD
function formatDate(date) {
    const d = new Date(date);
    let month = '' + (d.getMonth() + 1);
    let day = '' + d.getDate();
    const year = d.getFullYear();

    if (month.length < 2) month = '0' + month;
    if (day.length < 2) day = '0' + day;

    return [year, month, day].join('-');
}

// Mendapatkan tanggal hari ini dalam format YYYY-MM-DD
function getTodayDate() {
    return formatDate(new Date());
}

// --- INISIALISASI ---

function updateTime() {
    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('time-info').innerHTML = `
        <p><strong>Waktu Server:</strong> ${now.toLocaleDateString('id-ID', options)}</p>
    `;
}

// --- PENYIMPANAN DATA (LOCAL STORAGE) ---

function loadTasksFromLocalStorage() {
    const storedTasks = localStorage.getItem('companyToDoTasks');
    // Jika tidak ada data, kembalikan array kosong
    return storedTasks ? JSON.parse(storedTasks) : [];
}

function saveTasksToLocalStorage() {
    localStorage.setItem('companyToDoTasks', JSON.stringify(tasks));
}

// --- FUNGSI RENDERING / TAMPILAN ---

function renderTasks() {
    const todoListElement = document.getElementById('todo-list');
    const doneListElement = document.getElementById('done-list');
    const overdueListElement = document.getElementById('overdue-list'); // Untuk fungsionalitas PLUS
    
    // Kosongkan list yang ada
    todoListElement.innerHTML = '';
    doneListElement.innerHTML = '';
    overdueListElement.innerHTML = '';

    const today = getTodayDate();

    // Membagi tugas menjadi tiga kategori: Overdue, To Do, dan Done
    tasks.forEach(task => {
        const listItem = createTaskListItem(task, today);
        
        // Cek Overdue: Batas waktu sudah lewat DAN belum selesai
        const isOverdue = task.dueDate < today && !task.isCompleted;

        if (isOverdue) {
            overdueListElement.appendChild(listItem);
        } else if (task.isCompleted) {
            // Fungsionalitas 4: Menampilkan tugas selesai
            doneListElement.appendChild(listItem);
        } else {
            // Fungsionalitas 2: Menampilkan tugas hari tertentu
            todoListElement.appendChild(listItem);
        }
    });
}

function createTaskListItem(task, today) {
    const isOverdue = task.dueDate < today && !task.isCompleted;

    const li = document.createElement('li');
    li.className = `task-item ${task.isCompleted ? 'completed' : ''}`;
    li.dataset.id = task.id;

    // Komponen Kolom Centang
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.isCompleted;
    // Fungsionalitas 3: Mencoret/Memindahkan Tugas
    checkbox.addEventListener('change', () => toggleTaskStatus(task.id));

    // Komponen Task Info
    const info = document.createElement('div');
    info.className = 'task-info';
    info.innerHTML = `
        <span class="task-name">${task.text}</span>
        <div class="task-meta">
            <span class="priority-tag priority-${task.priority}">${task.priority}</span>
            <span>Batas Waktu: ${new Date(task.dueDate).toLocaleDateString('id-ID')}</span>
            ${isOverdue ? '<span style="color:red; font-weight:bold;">(TERLAMBAT)</span>' : ''}
        </div>
    `;

    // Button Delete (Menghapus salah satu task)
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-button';
    deleteBtn.textContent = 'X';
    deleteBtn.title = 'Hapus Tugas';
    deleteBtn.addEventListener('click', () => deleteTask(task.id));

    li.appendChild(checkbox);
    li.appendChild(info);
    li.appendChild(deleteBtn);

    return li;
}

// --- FUNGSI INTERAKSI (EVENT LISTENERS) ---

// Fungsionalitas 1: Menulis dan Menambahkan Agenda (Button Submit)
document.getElementById('submit-button').addEventListener('click', () => {
    const taskText = document.getElementById('task-text').value.trim();
    const taskPriority = document.getElementById('task-priority').value;
    const taskDueDate = document.getElementById('task-due-date').value;

    if (taskText === "") {
        alert("Deskripsi tugas tidak boleh kosong!");
        return;
    }

    // Set awal waktu yang tampil: Hari dan tanggal saat ini (jika input batas waktu kosong)
    const dueDate = taskDueDate || getTodayDate(); 

    const newTask = {
        id: Date.now(), // ID unik
        text: taskText,
        priority: taskPriority,
        dueDate: dueDate, 
        isCompleted: false,
    };

    tasks.push(newTask);
    saveTasksToLocalStorage();
    renderTasks();
    
    // Membersihkan Text Area dan Date Input
    document.getElementById('task-text').value = '';
    document.getElementById('task-due-date').value = '';
});

// Fungsionalitas 3: Toggle Status (Centang/Coret)
function toggleTaskStatus(id) {
    const taskIndex = tasks.findIndex(task => task.id === id);
    if (taskIndex > -1) {
        tasks[taskIndex].isCompleted = !tasks[taskIndex].isCompleted;
        saveTasksToLocalStorage();
        renderTasks(); // Render ulang untuk memindahkan tugas
    }
}

// Button Delete: Menghapus Individual Task
function deleteTask(id) {
    if (confirm("Apakah Anda yakin ingin menghapus tugas ini?")) {
        tasks = tasks.filter(task => task.id !== id);
        saveTasksToLocalStorage();
        renderTasks();
    }
}

// Fungsionalitas 5: Menghapus Seluruh To Do List (secara praktik, hanya menghapus yang DONE)
document.getElementById('delete-all-button').addEventListener('click', () => {
    if (confirm("Apakah Anda yakin ingin MENGHAPUS SEMUA tugas yang sudah selesai (Done)?")) {
        // Logika untuk menghapus hanya tugas yang sudah completed (isCompleted: true)
        tasks = tasks.filter(task => !task.isCompleted);
        saveTasksToLocalStorage();
        renderTasks();
    }
});

// --- INIALISASI APLIKASI ---
document.addEventListener('DOMContentLoaded', () => {
    updateTime();
    renderTasks();
});// Data Awal: Memuat tugas dari Local Storage (penyimpanan browser)
let tasks = loadTasksFromLocalStorage();

// --- FUNGSI UTILITY ---

// Mengonversi tanggal ke format YYYY-MM-DD
function formatDate(date) {
    const d = new Date(date);
    let month = '' + (d.getMonth() + 1);
    let day = '' + d.getDate();
    const year = d.getFullYear();

    if (month.length < 2) month = '0' + month;
    if (day.length < 2) day = '0' + day;

    return [year, month, day].join('-');
}

// Mendapatkan tanggal hari ini dalam format YYYY-MM-DD
function getTodayDate() {
    return formatDate(new Date());
}

// --- INISIALISASI ---

function updateTime() {
    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('time-info').innerHTML = `
        <p><strong>Waktu Server:</strong> ${now.toLocaleDateString('id-ID', options)}</p>
    `;
}

// --- PENYIMPANAN DATA (LOCAL STORAGE) ---

function loadTasksFromLocalStorage() {
    const storedTasks = localStorage.getItem('companyToDoTasks');
    // Jika tidak ada data, kembalikan array kosong
    return storedTasks ? JSON.parse(storedTasks) : [];
}

function saveTasksToLocalStorage() {
    localStorage.setItem('companyToDoTasks', JSON.stringify(tasks));
}

// --- FUNGSI RENDERING / TAMPILAN ---

function renderTasks() {
    const todoListElement = document.getElementById('todo-list');
    const doneListElement = document.getElementById('done-list');
    const overdueListElement = document.getElementById('overdue-list'); // Untuk fungsionalitas PLUS
    
    // Kosongkan list yang ada
    todoListElement.innerHTML = '';
    doneListElement.innerHTML = '';
    overdueListElement.innerHTML = '';

    const today = getTodayDate();

    // Membagi tugas menjadi tiga kategori: Overdue, To Do, dan Done
    tasks.forEach(task => {
        const listItem = createTaskListItem(task, today);
        
        // Cek Overdue: Batas waktu sudah lewat DAN belum selesai
        const isOverdue = task.dueDate < today && !task.isCompleted;

        if (isOverdue) {
            overdueListElement.appendChild(listItem);
        } else if (task.isCompleted) {
            // Fungsionalitas 4: Menampilkan tugas selesai
            doneListElement.appendChild(listItem);
        } else {
            // Fungsionalitas 2: Menampilkan tugas hari tertentu
            todoListElement.appendChild(listItem);
        }
    });
}

function createTaskListItem(task, today) {
    const isOverdue = task.dueDate < today && !task.isCompleted;

    const li = document.createElement('li');
    li.className = `task-item ${task.isCompleted ? 'completed' : ''}`;
    li.dataset.id = task.id;

    // Komponen Kolom Centang
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.isCompleted;
    // Fungsionalitas 3: Mencoret/Memindahkan Tugas
    checkbox.addEventListener('change', () => toggleTaskStatus(task.id));

    // Komponen Task Info
    const info = document.createElement('div');
    info.className = 'task-info';
    info.innerHTML = `
        <span class="task-name">${task.text}</span>
        <div class="task-meta">
            <span class="priority-tag priority-${task.priority}">${task.priority}</span>
            <span>Batas Waktu: ${new Date(task.dueDate).toLocaleDateString('id-ID')}</span>
            ${isOverdue ? '<span style="color:red; font-weight:bold;">(TERLAMBAT)</span>' : ''}
        </div>
    `;

    // Button Delete (Menghapus salah satu task)
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-button';
    deleteBtn.textContent = 'X';
    deleteBtn.title = 'Hapus Tugas';
    deleteBtn.addEventListener('click', () => deleteTask(task.id));

    li.appendChild(checkbox);
    li.appendChild(info);
    li.appendChild(deleteBtn);

    return li;
}

// --- FUNGSI INTERAKSI (EVENT LISTENERS) ---

// Fungsionalitas 1: Menulis dan Menambahkan Agenda (Button Submit)
document.getElementById('submit-button').addEventListener('click', () => {
    const taskText = document.getElementById('task-text').value.trim();
    const taskPriority = document.getElementById('task-priority').value;
    const taskDueDate = document.getElementById('task-due-date').value;

    if (taskText === "") {
        alert("Deskripsi tugas tidak boleh kosong!");
        return;
    }

    // Set awal waktu yang tampil: Hari dan tanggal saat ini (jika input batas waktu kosong)
    const dueDate = taskDueDate || getTodayDate(); 

    const newTask = {
        id: Date.now(), // ID unik
        text: taskText,
        priority: taskPriority,
        dueDate: dueDate, 
        isCompleted: false,
    };

    tasks.push(newTask);
    saveTasksToLocalStorage();
    renderTasks();
    
    // Membersihkan Text Area dan Date Input
    document.getElementById('task-text').value = '';
    document.getElementById('task-due-date').value = '';
});

// Fungsionalitas 3: Toggle Status (Centang/Coret)
function toggleTaskStatus(id) {
    const taskIndex = tasks.findIndex(task => task.id === id);
    if (taskIndex > -1) {
        tasks[taskIndex].isCompleted = !tasks[taskIndex].isCompleted;
        saveTasksToLocalStorage();
        renderTasks(); // Render ulang untuk memindahkan tugas
    }
}

// Button Delete: Menghapus Individual Task
function deleteTask(id) {
    if (confirm("Apakah Anda yakin ingin menghapus tugas ini?")) {
        tasks = tasks.filter(task => task.id !== id);
        saveTasksToLocalStorage();
        renderTasks();
    }
}

// Fungsionalitas 5: Menghapus Seluruh To Do List (secara praktik, hanya menghapus yang DONE)
document.getElementById('delete-all-button').addEventListener('click', () => {
    if (confirm("Apakah Anda yakin ingin MENGHAPUS SEMUA tugas yang sudah selesai (Done)?")) {
        // Logika untuk menghapus hanya tugas yang sudah completed (isCompleted: true)
        tasks = tasks.filter(task => !task.isCompleted);
        saveTasksToLocalStorage();
        renderTasks();
    }
});

// --- INIALISASI APLIKASI ---
document.addEventListener('DOMContentLoaded', () => {
    updateTime();
    renderTasks();
});