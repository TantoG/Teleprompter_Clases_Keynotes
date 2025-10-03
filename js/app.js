const App = {
    isRunning: false,
    isTestMode: false,
    originalTopics: null,
    originalBodyColor: '#1A094C',
    currentTopicIndex: 0,
    currentTopicElapsed: 0,
    totalElapsed: 0,
    moduleDuration: 40 * 60, // 40 minutes in seconds
    programmableTimerSeconds: 0,
    programmableTimerRunning: false,
    programmableTimer: null,
    timer: null,
    programmableTimerBox: document.getElementById('programmable-timer-box'),
    testBtn: document.getElementById('test-btn'),
    playPauseBtn: document.getElementById('play-pause-btn'),
    progressBar: document.getElementById('progress-bar'),

    play() {
        if (this.isRunning || topics.length === 0) return;
        this.isRunning = true;
        this.playPauseBtn.textContent = 'Pause';
        this.timer = setInterval(() => this.tick(), 1000);
    },

    pause() {
        this.isRunning = false;
        this.playPauseBtn.textContent = 'Play';
        clearInterval(this.timer);
        document.body.style.backgroundColor = this.originalBodyColor;
        if (this.isTestMode) {
            this.stopTest();
        }
    },

    reset() {
        this.pause();
        this.currentTopicIndex = 0;
        this.currentTopicElapsed = 0;
        this.totalElapsed = 0;
        this.updateUI();
    },

    tick() {
        if (!this.isRunning) return;

        const currentTopic = topics[this.currentTopicIndex];
        if (!currentTopic) {
            this.pause();
            return;
        }

        const currentColor = PALETTE[this.currentTopicIndex % PALETTE.length];
        document.body.style.backgroundColor = currentColor;

        this.currentTopicElapsed++;
        this.totalElapsed++;

        if (this.currentTopicElapsed >= currentTopic.duration) {
            this.nextTopic();
        }

        this.updateUI();
    },

    startTest() {
        if (this.isTestMode) return;

        this.isTestMode = true;
        this.originalTopics = JSON.parse(JSON.stringify(topics)); // Deep copy

        topics = topics.map(topic => ({
            ...topic,
            duration: Math.max(1, Math.round(topic.duration / 60))
        }));

        renderTopics();

        this.testBtn.textContent = 'TEST (ON)';
        this.testBtn.style.backgroundColor = '#e53e3e';

        if (!this.isRunning) {
            this.play();
        }
    },

    stopTest() {
        if (!this.isTestMode) return;

        this.isTestMode = false;
        if (this.originalTopics) {
            topics = this.originalTopics;
            this.originalTopics = null;
            renderTopics();
        }

        this.testBtn.textContent = 'TEST';
        this.testBtn.style.backgroundColor = '';
    },

    nextTopic() {
        if (this.currentTopicIndex < topics.length - 1) {
            this.currentTopicIndex++;
            this.currentTopicElapsed = 0;
        } else {
            this.pause();
        }
    },

    programmableTimerInitialSeconds: 0,

    startProgrammableTimer(minutes) {
        this.stopProgrammableTimer();
        this.programmableTimerInitialSeconds = minutes * 60;
        this.programmableTimerSeconds = minutes * 60;
        this.programmableTimerRunning = true;
        this.programmableTimerBox.classList.remove('timer-off');
        this.programmableTimer = setInterval(() => this.tickProgrammableTimer(), 1000);
    },

    stopProgrammableTimer() {
        this.programmableTimerRunning = false;
        clearInterval(this.programmableTimer);
        this.programmableTimerBox.classList.add('timer-off');
    },

    resetProgrammableTimer() {
        this.stopProgrammableTimer();
        this.programmableTimerSeconds = 0;
        this.programmableTimerInitialSeconds = 0;
        updateProgrammableTimerClock(this.programmableTimerSeconds);
        this.programmableTimerBox.classList.remove('blinking-warning');
        this.programmableTimerBox.classList.add('timer-off');
    },

    tickProgrammableTimer() {
        if (this.programmableTimerSeconds > 0) {
            this.programmableTimerSeconds--;
            updateProgrammableTimerClock(this.programmableTimerSeconds);

            if (this.programmableTimerSeconds <= this.programmableTimerInitialSeconds * 0.05) {
                this.programmableTimerBox.classList.add('blinking-warning');
            } else {
                this.programmableTimerBox.classList.remove('blinking-warning');
            }
        } else {
            this.stopProgrammableTimer();
            this.programmableTimerBox.classList.remove('blinking-warning');
        }
    },

    updateUI() {
        const currentTopic = topics[this.currentTopicIndex];
        const nextTopic = topics[this.currentTopicIndex + 1];
        const progress = currentTopic ? (this.currentTopicElapsed / currentTopic.duration) * 100 : 0;

        updateTopicDisplay(currentTopic, nextTopic);
        updateProgressBar(progress);

        // Update progress bar gradient
        if (currentTopic) {
            const startColor = PALETTE[this.currentTopicIndex % PALETTE.length];
            const endColor = nextTopic ? PALETTE[(this.currentTopicIndex + 1) % PALETTE.length] : startColor;
            this.progressBar.style.background = `linear-gradient(to right, ${startColor}, ${endColor})`;
        }

        const moduleElapsed = this.totalElapsed % this.moduleDuration;
        const moduleRemaining = this.moduleDuration - moduleElapsed;
        updateModuleClocks(moduleElapsed, this.moduleDuration);
        updateProgrammableTimerClock(this.programmableTimerSeconds);

        const moduleRemainingClockBox = document.getElementById('module-remaining-clock').parentElement;
        if (moduleRemaining <= 300) {
            moduleRemainingClockBox.classList.add('blinking-warning');
        } else {
            moduleRemainingClockBox.classList.remove('blinking-warning');
        }
    },

    init() {
        setupControls(this);
        this.updateUI();
        this.programmableTimerBox.classList.add('timer-off'); // Set initial off color
    }
};

function startApp() {
    App.init();
}