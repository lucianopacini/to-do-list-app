// ================================
// 1. Prendiamo di elementi dall'HTML
// ================================

// Bottone "Aggiungi"
const addBtn = document.getElementById('addBtn');

// Input dove scrivi il task
const taskInput = document.getElementById('taskInput');

// Lista <ul> dove finiscono i task
const taskList = document.getElementById('taskList');
const filterBtns = document.querySelectorAll('.filter-btn');

let currentCategory = 'default';

// Concetto chiave:
// Con getElementById sto dicendo a JS:
// “Ehi, tieni questo elemento pronto, lo useremo dopo”.


// ====================================================
// 2. Quando la pagina si apre, carichiamo i task salvati
// ====================================================

document.addEventListener('DOMContentLoaded', () => {
    // Prendo i task dal localStorage (se esistono)
    const savedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
    // Per ogni task salvato, lo ricreo nella lista
    savedTasks.forEach(task =>
        createTaskElement(task.text, task.category, task.done)
    );
});

// Concetto chiave:
// Appena la pagina è pronta, JS ricostruisce la lista
// usando i dati salvati nel browser.
// Questa è memoria, ed è già una cosa “da app vera”.


// ==============================================
// 3. Funzione che CREA un task (il cuore di tutto)
// ==============================================

function createTaskElement(taskText, category = 'default', done = false) {

    // Creo un <li>
    const li = document.createElement('li');

    // Classe opzionale (va benissimo metterla qui)
    li.classList.add('task-item');

    // Assegno la categoria al task
    li.dataset.category = category;

    //Qui stai dicendo:
    //“Questo task appartiene a questa categoria”
    //Ed è per questo che CSS e filtri funzionano.


    // =====================
    // 4. Spunta ✔ (completa)
    // =====================

    const completeBtn = document.createElement('span');
    completeBtn.textContent = '✔';
    completeBtn.classList.add('complete-btn');
    li.appendChild(completeBtn);

    // 👉 Creo la spunta, le do una classe e la metto nel task.


    // ==============
    // 5. Testo del task
    // ==============

    const textSpan = document.createElement('span');
    textSpan.textContent = taskText;
    textSpan.classList.add('task-text');
    li.appendChild(textSpan);

    //Questo è il testo che clicchi:
    // → linea sopra
    // → spunta visibile


    // ================
    // 6. X per eliminare
    // ================

    const removeBtn = document.createElement('span');
    removeBtn.textContent = '✖';
    removeBtn.classList.add('remove-btn');
    li.appendChild(removeBtn);


    // ===========================
    // 7. Cosa succede quando clicchi
    // ===========================

    // Click sul testo → completato
    textSpan.addEventListener('click', () => {
        li.classList.toggle('completed');
        saveTasks();
    });

    // Rimuovi task
    removeBtn.addEventListener('click', () => {
        li.remove();
        saveTasks();
    });

    //Concetto enorme che ho capito:
    // “Quando succede QUESTO evento, fai QUESTA azione”
    // Questa è la logica degli eventi.


    // =======================
    // 8. Se era già completato
    // =======================

    if (done) li.classList.add('completed');

    // Aggiungo il task alla lista
    taskList.appendChild(li);
    applyFilter();
}


// =====================================
// 9. Funzione per aggiungere un nuovo task
// =====================================

function addTask() {
    const taskText = taskInput.value.trim();
    if (!taskText) return;

    createTaskElement(taskText, currentCategory);
    taskInput.value = '';
    saveTasks();
}

// Qui unisco:
// input
// funzione
// salvataggio


// =========================
// 10. Salvataggio nel browser
// =========================

function saveTasks() {
    const tasks = [];
    document.querySelectorAll('#taskList li').forEach(li => {
        tasks.push({
            text: li.querySelector('.task-text').textContent,
            category: li.dataset.category,
            done: li.classList.contains('completed')
        });
    });
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Questo è il ponte tra oggi e domani
// Chiudi il browser → riapri → i tuoi obiettivi sono ancora lì.


// Gestione filtri
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        currentCategory = btn.dataset.category;
        applyFilter();
    });
});

// Applica filtro
function applyFilter() {
    document.querySelectorAll('#taskList li').forEach(li => {
        if (
            currentCategory === 'default' ||
            li.dataset.category === currentCategory
        ) {
            li.style.display = '';
        } else {
            li.style.display = 'none';
        }
    });
}

// Eventi
addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') addTask();
});