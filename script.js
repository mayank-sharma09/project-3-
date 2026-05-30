// ========================
// 1. Setup JavaScript
// ========================
console.log("Portfolio website loaded successfully!");

// ========================
// 2. DOM Manipulation
// ========================
const heading = document.querySelector("header h1");
heading.textContent = "Mayank Sharma | Portfolio";

// Change heading color on page load
heading.style.transition = "0.3s";

// ========================
// 3. Event Handling
// ========================

// Hover effect on profile image
const profileImage = document.querySelector("#about img");

profileImage.addEventListener("mouseover", () => {
  profileImage.style.transform = "scale(1.1)";
});

profileImage.addEventListener("mouseout", () => {
  profileImage.style.transform = "scale(1)";
});

// ========================
// 4. Dark Mode Feature
// ========================
function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");

  const isDark = document.body.classList.contains("dark-mode");

  localStorage.setItem("darkMode", isDark);
}

const darkModeBtn = document.createElement("button");
darkModeBtn.textContent = "🌙 Dark Mode";
darkModeBtn.style.margin = "10px";

document.querySelector("header").appendChild(darkModeBtn);

darkModeBtn.addEventListener("click", toggleDarkMode);

// Load saved theme
if (localStorage.getItem("darkMode") === "true") {
  document.body.classList.add("dark-mode");
}

// ========================
// 5. Smooth Scroll Feature
// ========================
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {
  link.addEventListener("click", function (e) {
    e.preventDefault();

    const target = document.querySelector(
      this.getAttribute("href")
    );

    target.scrollIntoView({
      behavior: "smooth"
    });
  });
});

// ========================
// 6. Form Validation
// ========================
const form = document.querySelector("form");
const nameInput = document.querySelector(
  'input[name="name"]'
);
const emailInput = document.querySelector(
  'input[name="email"]'
);
const messageInput = document.querySelector(
  'textarea[name="message"]'
);

// Reusable function
function showError(input, message) {
  let error = input.nextElementSibling;

  if (
    !error ||
    !error.classList.contains("error-message")
  ) {
    error = document.createElement("small");
    error.classList.add("error-message");
    error.style.color = "red";

    input.insertAdjacentElement("afterend", error);
  }

  error.textContent = message;
}

function clearError(input) {
  const error = input.nextElementSibling;

  if (
    error &&
    error.classList.contains("error-message")
  ) {
    error.textContent = "";
  }
}

// Real-time validation
nameInput.addEventListener("input", () => {
  if (nameInput.value.trim().length < 3) {
    showError(
      nameInput,
      "Name must be at least 3 characters."
    );
  } else {
    clearError(nameInput);
  }
});

emailInput.addEventListener("input", () => {
  const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(emailInput.value)) {
    showError(
      emailInput,
      "Enter a valid email address."
    );
  } else {
    clearError(emailInput);
  }
});

messageInput.addEventListener("input", () => {
  if (messageInput.value.trim().length < 10) {
    showError(
      messageInput,
      "Message must contain at least 10 characters."
    );
  } else {
    clearError(messageInput);
  }
});

// Submit validation
form.addEventListener("submit", function (e) {
  e.preventDefault();

  let isValid = true;

  if (nameInput.value.trim().length < 3) {
    showError(
      nameInput,
      "Name must be at least 3 characters."
    );
    isValid = false;
  }

  if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
      emailInput.value
    )
  ) {
    showError(
      emailInput,
      "Enter a valid email address."
    );
    isValid = false;
  }

  if (messageInput.value.trim().length < 10) {
    showError(
      messageInput,
      "Message must contain at least 10 characters."
    );
    isValid = false;
  }

  if (isValid) {
    alert("Message sent successfully!");
    form.reset();
  }
});

// ========================
// 7. Typing Effect Feature
// ========================
const subtitle = document.querySelector("header p");

const text = "Frontend Developer & UI/UX Designer";

function typeWriter(element, text, speed = 100) {
  let index = 0;

  element.textContent = "";

  const timer = setInterval(() => {
    element.textContent += text[index];
    index++;

    if (index >= text.length) {
      clearInterval(timer);
    }
  }, speed);
}

typeWriter(subtitle, text);

// ========================
// 8. Welcome Message
// ========================
window.addEventListener("load", () => {
  console.log("Website fully loaded.");
});