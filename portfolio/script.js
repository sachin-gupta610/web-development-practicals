const greetBtn = document.getElementById("greetBtn");
const greetMessage = document.getElementById("greetMessage");

greetBtn.addEventListener("click", function () {
    greetMessage.textContent = "Welcome to my portfolio! Thanks for visiting, feel free to explore my work.";
});