let time = 0;
let intervalId = null;
let isPaused = false;
function startTimer() {
    if (intervalId === null) { 
        intervalId = setInterval(function() {
            time++;
            let hours = Math.floor(time / 3600); 
            let minutes = Math.floor((time % 3600) / 60); 
            let seconds = time % 60; 

            document.getElementById("timer").innerHTML = 
                `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        }, 1000);
    }
}

document.getElementById('startBtn').addEventListener('click', startTimer);


function stopTimer() {
    if (intervalId !== null) {
        clearInterval(intervalId);
        intervalId = null;
        isPaused = false;
    }
}

document.getElementById('stopBtn').addEventListener('click', stopTimer);

function reSetTimer(){
    time=0;
    document.getElementById("timer").innerHTML = "00:00:00";
}

document.getElementById('reSetBtn').addEventListener('click', reSetTimer);