const display = document.querySelector(".display");
const startBtn = document.querySelector("#start");
const stopBtn = document.querySelector("#stop");
const resetBtn = document.querySelector("#reset");

const inputHours = document.querySelector("#input-hours");
const inputMinutes = document.querySelector("#input-minutes");
const inputSeconds = document.querySelector("#input-seconds");

let totalSeconds = 0;
let timerId = null;

startBtn.addEventListener("click", () => {
    if (timerId !== null) return;

    if (totalSeconds <= 0) {
        const hrs = parseInt(inputHours.value) || 0;
        const mins = parseInt(inputMinutes.value) || 0;
        const secs = parseInt(inputSeconds.value) || 0;

        totalSeconds = (hrs * 3600) + (mins * 60) + secs;

        if (totalSeconds <= 0) {
            alert("Please enter a valid time duration!");
            return;
        }
    }

    timerId = setInterval(() => {
        totalSeconds--;

        updateDisplay();

        if (totalSeconds <= 0) {
            clearInterval(timerId);
            timerId = null;
            display.innerText = "00:00:00";
            
            setTimeout(() => {
                alert("Time's up!");
            }, 10);
        }
    }, 1000);
});

stopBtn.addEventListener("click", () => {
    clearInterval(timerId);
    timerId = null;
});

resetBtn.addEventListener("click", () => {
    clearInterval(timerId);
    timerId = null;
    totalSeconds = 0;

    inputHours.value = "";
    inputMinutes.value = "";
    inputSeconds.value = "";

    display.innerText = "00:00:00";
});

function updateDisplay() {
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;

    const formattedH = h < 10 ? "0" + h : h;
    const formattedM = m < 10 ? "0" + m : m;
    const formattedS = s < 10 ? "0" + s : s;

    display.innerText = `${formattedH}:${formattedM}:${formattedS}`;
}