const currentTopicTitleElement = document.getElementById('current-topic-title');
const nextTopicPElement = document.getElementById('next-topic-p');
const progressBarElement = document.getElementById('progress-bar');

function updateTopicDisplay(currentTopic, nextTopic) {
    currentTopicTitleElement.textContent = currentTopic ? currentTopic.title : '---';
    nextTopicPElement.textContent = `Próximo tema: ${nextTopic ? nextTopic.title : '---'}`;
}

function updateProgressBar(progress) {
    progressBarElement.style.width = `${progress}%`;
}
