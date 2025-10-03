const playPauseBtn = document.getElementById('play-pause-btn');
const resetBtn = document.getElementById('reset-btn');
const testBtn = document.getElementById('test-btn');
const timerInput = document.getElementById('timer-input');
const startTimerBtn = document.getElementById('start-timer-btn');
const stopTimerBtn = document.getElementById('stop-timer-btn');
const resetTimerBtn = document.getElementById('reset-timer-btn');
const timerPresetBtns = document.querySelectorAll('.timer-preset-btn');

function setupControls(app) {
    playPauseBtn.addEventListener('click', () => {
        if (app.isRunning) {
            app.pause();
        } else {
            app.play();
        }
    });

    resetBtn.addEventListener('click', () => {
        app.reset();
    });

    testBtn.addEventListener('click', () => {
        app.startTest();
    });

    startTimerBtn.addEventListener('click', () => {
        const minutes = parseInt(timerInput.value);
        if (minutes > 0) {
            app.startProgrammableTimer(minutes);
        }
    });

    stopTimerBtn.addEventListener('click', () => {
        app.stopProgrammableTimer();
    });

    resetTimerBtn.addEventListener('click', () => {
        app.resetProgrammableTimer();
    });

    timerPresetBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const minutes = parseInt(btn.dataset.minutes);
            app.startProgrammableTimer(minutes);
        });
    });
}
