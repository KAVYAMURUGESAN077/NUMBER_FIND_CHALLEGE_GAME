let randomNumber = Math.floor(Math.random() * 100) + 1;
let chances = 10;

document.getElementById("guessBtn").addEventListener("click", function() {
    let guess = Number(document.getElementById("guessInput").value);
    let message = document.getElementById("message");
    let chancesText = document.getElementById("chances");

    if (!guess || guess < 1 || guess > 100) {
        message.textContent = "⚠ Please enter a number between 1 and 100!";
        return;
    }

    chances--;

    if (guess === randomNumber) {
        window.location.href = "win.html";
    } else if (chances === 0) {
        window.location.href = "lose.html";
    } else if (guess > randomNumber) {
        message.textContent = "📉 Number too high! Try a smaller number.";
    } else {
        message.textContent = "📈 Number too low! Try a bigger number.";
    }

    chancesText.textContent = `Chances Left: ${chances}`;
});

