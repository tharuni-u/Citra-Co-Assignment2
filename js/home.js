
// Greeting based on time
const hour = new Date().getHours();

let greeting = "GOOD EVENING";

if (hour < 12) {
    greeting = "GOOD MORNING";
} else if (hour < 17) {
    greeting = "GOOD AFTERNOON";
}

document.getElementById("greeting").textContent =
    greeting + " · AUTUMN EDIT 2026";

// Finish picker
const finishes = document.querySelectorAll(".finish");
const vase = document.getElementById("heroVase");

finishes.forEach(button => {
    button.addEventListener("click", () => {
        finishes.forEach(item => item.classList.remove("active"));
        button.classList.add("active");

        const color = button.dataset.color;

        if (color === "white") vase.style.background = "#ffffff";
        if (color === "peach") vase.style.background = "#f5c3a5";
        if (color === "orange") vase.style.background = "#f58a32";
    });
});

// Read more
document.getElementById("readMore").addEventListener("click", function() {
    const tips = document.getElementById("extraTips");

    tips.classList.toggle("hidden");

    this.textContent = tips.classList.contains("hidden")
        ? "READ MORE +"
        : "SHOW LESS -";
});

// Newsletter
let emails = JSON.parse(localStorage.getItem("citraEmails")) || [];

document.getElementById("newsletterForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim().toLowerCase();
    const message = document.getElementById("newsletterMessage");

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        message.textContent = "Please enter a valid email.";
        return;
    }

    if (emails.includes(email)) {
        message.textContent = "You are already on the list!";
        return;
    }

    emails.push(email);
    localStorage.setItem("citraEmails", JSON.stringify(emails));

    message.textContent = "Welcome to the Citra letter!";
    this.reset();
});
