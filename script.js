// state
let currentScreen = 'home';
let historyItems = [];
let recordInterval;
let timerSeconds = 0;

function showScreen(name) {
    document.querySelectorAll('.screen').forEach(s => {
        if (s.id === name + '-screen') {
            s.classList.remove('hidden');
        } else {
            s.classList.add('hidden');
        }
    });
    // sidebar active
    document.querySelectorAll('.nav-btn').forEach(b => {
        if (b.dataset.screen === name) {
            b.classList.add('active');
        } else {
            b.classList.remove('active');
        }
    });
    // show tabs on flow screens
    const flowScreens = ['record', 'details', 'generate'];
    if (flowScreens.includes(name)) {
        document.getElementById('flow-tabs').style.display = 'flex';
        document.querySelectorAll('.top-tabs .tab').forEach(tab => {
            tab.classList.toggle('active', tab.dataset.step === name);
        });
    } else {
        document.getElementById('flow-tabs').style.display = 'none';
    }
    currentScreen = name;
}

function updateHistoryView() {
    const container = document.getElementById('history-content');
    container.innerHTML = '';
    if (historyItems.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'history-empty';
        empty.innerHTML = `
            <p>History is empty. Start your first meeting in one click.</p>
            <button id="start-now" class="primary-btn">Start Now</button>
        `;
        container.appendChild(empty);
        document.getElementById('start-now').addEventListener('click', () => showScreen('record'));
    } else {
        const table = document.createElement('table');
        table.className = 'history-list';
        table.innerHTML = `
            <thead><tr><th>Title</th><th>Created At</th><th>Type</th><th>Action</th></tr></thead>
            <tbody></tbody>
        `;
        historyItems.forEach(item => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${item.title}</td>
                <td>${item.created}</td>
                <td>${item.type}</td>
                <td><button class="icon-btn">&#128065;</button></td>
            `;
            table.querySelector('tbody').appendChild(tr);
        });
        container.appendChild(table);
    }
}

function toggleTheme() {
    document.body.classList.toggle('dark-mode');
}

function startTimer() {
    recordInterval = setInterval(() => {
        timerSeconds++;
        const m = String(Math.floor(timerSeconds/60)).padStart(2,'0');
        const s = String(timerSeconds%60).padStart(2,'0');
        document.getElementById('timer').textContent = `${m}:${s}`;
    }, 1000);
}
function stopTimer() {
    clearInterval(recordInterval);
}

function setupEvents() {
    document.querySelectorAll('.nav-btn').forEach(btn => {
        const screen = btn.dataset.screen;
        if (screen) {
            btn.addEventListener('click', () => showScreen(screen));
        }
    });
    document.getElementById('start-btn').addEventListener('click', () => showScreen('record'));
    document.getElementById('start-now')?.addEventListener('click', () => showScreen('record'));
    document.getElementById('theme-toggle').addEventListener('click', toggleTheme);

    document.querySelectorAll('.top-tabs .tab').forEach(tab => {
        tab.addEventListener('click', () => showScreen(tab.dataset.step));
    });

    document.getElementById('next-from-record').addEventListener('click', () => showScreen('details'));
    document.getElementById('next-from-details').addEventListener('click', () => showScreen('generate'));

    document.getElementById('generate-btn').addEventListener('click', () => {
        const btn = document.getElementById('generate-btn');
        btn.disabled = true;
        btn.textContent = 'Generating...';
        setTimeout(() => {
            btn.disabled = false;
            btn.textContent = 'Generate M.M';
            // add history item example
            historyItems.unshift({
                title: document.getElementById('meeting-title').value || 'Untitled Meeting',
                created: new Date().toLocaleString(),
                type: 'Minutes'
            });
            updateHistoryView();
            showScreen('success');
        }, 1800);
    });

    document.getElementById('home-from-success').addEventListener('click', () => showScreen('home'));
    document.getElementById('another-from-success').addEventListener('click', () => {
        showScreen('record');
    });

    // record button toggle
    document.getElementById('record-btn').addEventListener('click', () => {
        const btn = document.getElementById('record-btn');
        if (btn.classList.contains('recording')) {
            btn.classList.remove('recording');
            stopTimer();
        } else {
            btn.classList.add('recording');
            timerSeconds = 0;
            document.getElementById('timer').textContent = '00:00';
            startTimer();
        }
    });

    // file input
    document.getElementById('upload-btn').addEventListener('click', () => {
        document.getElementById('file-input').click();
    });

    document.getElementById('location-type').addEventListener('change', (e) => {
        const locGroup = document.getElementById('location-group');
        const label = document.getElementById('location-label');
        if (e.target.value === 'online') {
            label.textContent = 'Meeting Link';
        } else {
            label.textContent = 'Location';
        }
    });
}

// initialize
window.addEventListener('DOMContentLoaded', () => {
    setupEvents();
    updateHistoryView();
});
