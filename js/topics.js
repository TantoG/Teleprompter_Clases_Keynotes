const topicTitleInput = document.getElementById('topic-title-input');
const topicDurationInput = document.getElementById('topic-duration-input');
const addTopicBtn = document.getElementById('add-topic-btn');
const topicListTbody = document.getElementById('topic-list-tbody');
const classDropdown = document.getElementById('class-dropdown');
const loadClassBtn = document.getElementById('load-class-btn');
const clearAllBtn = document.getElementById('clear-all-btn');

let topics = [];

// Hardcoded list of available class files
const availableFiles = ['default.txt'];

function populateClassDropdown() {
    classDropdown.innerHTML = '';
    availableFiles.forEach(fileName => {
        const item = document.createElement('div');
        item.textContent = fileName;
        item.classList.add('dropdown-item');

        item.addEventListener('click', () => {
            loadClassFile(fileName);
            classDropdown.classList.remove('show');
        });

        classDropdown.appendChild(item);
    });
}

function addTopic() {
    const title = topicTitleInput.value;
    const durationInMinutes = parseInt(topicDurationInput.value);

    if (title && durationInMinutes > 0) {
        const duration = durationInMinutes * 60; // Convert minutes to seconds
        const topic = { title, duration };
        topics.push(topic);
        renderTopics();
        topicTitleInput.value = '';
        topicDurationInput.value = '';
    }
}

function deleteTopic(index) {
    topics.splice(index, 1);
    renderTopics();
}

function clearAllTopics() {
    if (confirm('¿Estás seguro de que quieres borrar todos los eventos?')) {
        topics = [];
        renderTopics();
        App.reset();
    }
}

function moveTopicUp(index) {
    if (index === 0) return;
    const temp = topics[index];
    topics[index] = topics[index - 1];
    topics[index - 1] = temp;
    renderTopics();
}

function moveTopicDown(index) {
    if (index === topics.length - 1) return;
    const temp = topics[index];
    topics[index] = topics[index + 1];
    topics[index + 1] = temp;
    renderTopics();
}

function renderTopics() {
    topicListTbody.innerHTML = '';
    topics.forEach((topic, index) => {
        topic.order = index + 1;
        const row = document.createElement('tr');

        // Color Indicator Cell
        const colorCell = document.createElement('td');
        const colorIndicator = document.createElement('div');
        colorIndicator.classList.add('color-indicator');
        const color = PALETTE[index % PALETTE.length];
        colorIndicator.style.backgroundColor = color;
        colorCell.appendChild(colorIndicator);
        row.appendChild(colorCell);
        
        const orderCell = document.createElement('td');
        orderCell.textContent = topic.order;
        row.appendChild(orderCell);

        const titleCell = document.createElement('td');
        titleCell.classList.add('topic-title-cell');
        titleCell.textContent = topic.title;
        row.appendChild(titleCell);

        const durationCell = document.createElement('td');
        durationCell.textContent = formatDuration(topic.duration);
        row.appendChild(durationCell);

        const actionsCell = document.createElement('td');
        
        const upBtn = document.createElement('button');
        upBtn.classList.add('action-btn');
        upBtn.innerHTML = '&uarr;';
        upBtn.onclick = () => moveTopicUp(index);
        if (index === 0) upBtn.disabled = true;
        actionsCell.appendChild(upBtn);

        const downBtn = document.createElement('button');
        downBtn.classList.add('action-btn');
        downBtn.innerHTML = '&darr;';
        downBtn.onclick = () => moveTopicDown(index);
        if (index === topics.length - 1) downBtn.disabled = true;
        actionsCell.appendChild(downBtn);

        const deleteBtn = document.createElement('button');
        deleteBtn.classList.add('action-btn', 'delete-btn');
        deleteBtn.textContent = '🗑️';
        deleteBtn.onclick = () => deleteTopic(index);
        actionsCell.appendChild(deleteBtn);

        row.appendChild(actionsCell);

        topicListTbody.appendChild(row);
    });
}

function formatDuration(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function loadClassFile(fileName) {
    fetch(`data/${fileName}?v=${new Date().getTime()}`)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.text();
        })
        .then(text => {
            const entries = text.trim().split('--');
            topics = []; // Clear existing topics
            entries.forEach(entry => {
                if (entry.trim() === '') return;

                const parts = entry.trim().split(',');
                if (parts.length === 3) {
                    const title = parts[1].trim();
                    const durationStr = parts[2].trim();
                    const durationParts = durationStr.split(':').map(Number);
                    
                    if (title && durationParts.length === 2 && !isNaN(durationParts[0]) && !isNaN(durationParts[1])) {
                        const duration = durationParts[0] * 60 + durationParts[1];
                        if (duration > 0) {
                            topics.push({ title, duration });
                        }
                    }
                }
            });
            renderTopics();
        })
        .catch(error => {
            console.error(`Error loading class file ${fileName}:`, error);
            alert(`Error al cargar el archivo de clase: ${error.message}. Asegúrate de estar ejecutando la aplicación desde un servidor web local.`);
        });
}

// Event Listeners
addTopicBtn.addEventListener('click', addTopic);
clearAllBtn.addEventListener('click', clearAllTopics);

loadClassBtn.addEventListener('click', () => {
    classDropdown.classList.toggle('show');
});

// Close dropdown if clicked outside
window.onclick = function(event) {
  if (!event.target.matches('.dropbtn')) {
    const dropdowns = document.getElementsByClassName("dropdown-content");
    for (let i = 0; i < dropdowns.length; i++) {
      let openDropdown = dropdowns[i];
      if (openDropdown.classList.contains('show')) {
        openDropdown.classList.remove('show');
      }
    }
  }
}

// Initialize
populateClassDropdown();