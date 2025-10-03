const currentTimeClock = document.getElementById('current-time-clock');
const moduleElapsedClock = document.getElementById('module-elapsed-clock');
const moduleRemainingClock = document.getElementById('module-remaining-clock');
const programmableTimerClock = document.getElementById('programmable-timer-clock');

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function updateCurrentTimeClock() {
    const now = new Date();
    const options = { timeZone: 'America/Argentina/Buenos_Aires', hour: '2-digit', minute: '2-digit', hour12: false };
    const timeString = now.toLocaleTimeString('es-AR', options);
    currentTimeClock.textContent = timeString;
}

function updateModuleClocks(elapsed, duration) {
    moduleElapsedClock.textContent = formatTime(elapsed);
    moduleRemainingClock.textContent = formatTime(duration - elapsed);
}

function updateProgrammableTimerClock(seconds) {
    programmableTimerClock.textContent = formatTime(seconds);
}

setInterval(updateCurrentTimeClock, 1000);
updateCurrentTimeClock();
