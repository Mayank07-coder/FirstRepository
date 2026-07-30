
const display = document.querySelector(".display");
const startBtn = document.querySelector("#start");
const stopBtn = document.querySelector("#stop");
const resetBtn = document.querySelector("#reset");
const lapBtn = document.querySelector("#lap");
const lapsList = document.querySelector("#laps-list");

let hours = 0;
let minutes = 0;
let seconds = 0;
let milliseconds = 0;
let timerId = null;

startBtn.addEventListener("click", () => {
    if (timerId !== null) return;

    timerId = setInterval(() => {
        milliseconds++;

        if (milliseconds === 100) {
            seconds++;
            milliseconds = 0;
        }

        if (seconds === 60) {
            minutes++;
            seconds = 0;
        }

        if (minutes === 60) {
            hours++;
            minutes = 0;
        }

        updateDisplay();
    }, 10);
});


stopBtn.addEventListener("click", () => {
    clearInterval(timerId);
    timerId = null; 
});

resetBtn.addEventListener("click", () => {
    clearInterval(timerId);
    timerId = null;

    hours = 0;
    minutes = 0;
    seconds = 0;
    milliseconds = 0;

    updateDisplay();

    if (lapsList) {
        lapsList.innerHTML = "";
    }
});

lapBtn.addEventListener("click", () => {
    if (timerId === null) return;

    const currentTime = display.innerText;

    if (lapsList) {
        const lapItem = document.createElement("li");
        const lapNumber = lapsList.children.length + 1;
        lapItem.innerText = `Lap ${lapNumber}: ${currentTime}`;
        
        lapsList.appendChild(lapItem);
        lapsList.scrollTop = lapsList.scrollHeight;
    }
});

function updateDisplay() {
    let h = hours < 10 ? "0" + hours : hours;
    let m = minutes < 10 ? "0" + minutes : minutes;
    let s = seconds < 10 ? "0" + seconds : seconds;
    let ms = milliseconds < 10 ? "0" + milliseconds : milliseconds;

    display.innerText = `${h}:${m}:${s}:${ms}`;
}