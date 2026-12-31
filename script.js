
const enterButton = document.getElementById("enterButton");

const description = document.querySelector(".description");
const subtitle = document.querySelector(".subtitle");
const welcome = document.querySelector(".welcome");

let hasEntered = false;

if (enterButton) {
    enterButton.addEventListener("click", function () {

        if (!hasEntered) {

            // Memulai musik ketika tombol pertama ditekan
            startMusic();

            subtitle.textContent = "Welcome to our little world ♡";

            description.textContent =
                "This little universe holds our memories, stories, and dreams together.";

            enterButton.textContent = "Let's Begin! 💗";

            const message = document.createElement("p");

            message.textContent =
                "A special place, created just for you, Hilya. 🎀";

            message.style.color = "#d85b91";
            message.style.marginTop = "20px";
            message.style.fontSize = "14px";

            welcome.appendChild(message);

            hasEntered = true;

        } else {

            // Klik kedua masuk ke halaman cerita
            window.location.href = "beginning.html";

        }

    });
}
