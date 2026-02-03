const form = document.getElementById("registerForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");
const courseSelect = document.getElementById("course");

function showError(input, message) {
  input.nextElementSibling.textContent = message;
}

function clearError(input) {
  input.nextElementSibling.textContent = "";
}   
nameInput.addEventListener("input", () => {
  if (nameInput.value.trim() === "") {
    showError(nameInput, "Name is required");
  } else {
    clearError(nameInput);
  }
});
emailInput.addEventListener("input", () => {
  const email = emailInput.value;
  if (!email.includes("@") || !email.includes(".")) {
    showError(emailInput, "Enter a valid email");
  } else {
    clearError(emailInput);
  }
});
passwordInput.addEventListener("input", () => {
  if (passwordInput.value.length < 6) {
    showError(passwordInput, "Password must be at least 6 characters");
  } else {
    clearError(passwordInput);
  }
});

// Confirm password validation
confirmPasswordInput.addEventListener("input", () => {
  if (confirmPasswordInput.value !== passwordInput.value) {
    showError(confirmPasswordInput, "Passwords do not match");
  } else {
    clearError(confirmPasswordInput);
  }
});

// Course validation
courseSelect.addEventListener("change", () => {
  if (courseSelect.value === "") {
    showError(courseSelect, "Please select a course");
  } else {
    clearError(courseSelect);
  }
});

// Final submit check
form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (
    nameInput.value.trim() &&
    emailInput.value.includes("@") &&
    emailInput.value.includes(".") &&
    passwordInput.value.length >= 6 &&
    passwordInput.value === confirmPasswordInput.value &&
    courseSelect.value !== ""
  ) {
    alert("Registration Successful 🎉");
    form.reset();
  } else {
    alert("Please fix the errors before submitting");
  }
});
