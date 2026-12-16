let progress = 0;

function startScan() {
    const message = document.getElementById("message");
    const bar = document.getElementById("progress");
    const percentage = document.getElementById("percentage");
    const reveal = document.getElementById("reveal");

    const button = document.getElementById("startBtn");
    const restart = document.getElementById("restartBtn");

    button.disabled = true;
    button.style.display = "none";

    message.textContent = "Scanning imaginary files...";

    const timer = setInterval(function() {
        progress += 2;

        bar.style.width = progress + "%";
        percentage.textContent = progress + "%";

        if (progress === 30) {
            message.textContent = "Checking your gaming skills...";
        }

        if (progress === 60) {
            message.textContent = "Analyzing your search history... 😂";
        }

        if (progress === 90) {
            message.textContent = "Preparing the surprise...";
        }

        if (progress >= 100) {
            clearInterval(timer);

            message.textContent = "Scan complete!";

            reveal.textContent =
                "😂 GOTCHA! YOU'VE BEEN PRANKED!";

            restart.hidden = false;
        }

    }, 100);
}