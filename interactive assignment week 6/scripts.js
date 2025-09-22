// ============================
// Part 1: Event Handling
// ============================

// Toggle a hidden message when button is clicked
const toggleBtn = document.getElementById("toggleMessageBtn");
const message = document.getElementById("message");

toggleBtn.addEventListener("click", () => {
  if (message.style.display === "none") {
    message.style.display = "block";
  } else {
    message.style.display = "none";
  }
});

// ============================
// Part 2: Interactive Elements
// ============================

// Light/Dark Mode Toggle
const modeToggle = document.getElementById("modeToggle");
modeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

// Counter Game
let counter = 0;
const counterValue = document.getElementById("counterValue");

document.getElementById("incrementBtn").addEventListener("click", () => {
  counter++;
  counterValue.textContent = counter;
});

document.getElementById("decrementBtn").addEventListener("click", () => {
  counter--;
  counterValue.textContent = counter;
});

// ============================
// Part 3: Form Validation
// ============================

// Form validation logic
const signupForm = document.getElementById("signupForm");
const feedback = document.getElementById("formFeedback");

signupForm.addEventListener("submit", (event) => {
  event.preventDefault(); // stop form from submitting

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();

  // Validation conditions
  if (name === "") {
    feedback.textContent = "⚠️ Name cannot be empty.";
    feedback.style.color = "red";
  } else if (!/^[\w.-]+@[\w.-]+\.\w+$/.test(email)) {
    feedback.textContent = "⚠️ Please enter a valid email.";
    feedback.style.color = "red";
  } else if (password.length < 6) {
    feedback.textContent = "⚠️ Password must be at least 6 characters.";
    feedback.style.color = "red";
  } else {
    feedback.textContent = "✅ Registration successful!";
    feedback.style.color = "green";

    // Reset form
    signupForm.reset();
  }
});
