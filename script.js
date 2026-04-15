// Toggle Password
function togglePassword(id) {
  let field = document.getElementById(id);
  field.type = field.type === "password" ? "text" : "password";
}

// SIGNUP FUNCTION
function signup() {
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();
  let confirmPassword = document.getElementById("confirmPassword").value.trim();

  // Error elements
  let nameError = document.getElementById("nameError");
  let emailError = document.getElementById("emailError");
  let passwordError = document.getElementById("passwordError");
  let confirmPasswordError = document.getElementById("confirmPasswordError");

  // Reset errors
  nameError.innerText = "";
  emailError.innerText = "";
  passwordError.innerText = "";
  confirmPasswordError.innerText = "";

  // Validation
  if (name === "") {
    nameError.innerText = "Name is required";
    return;
  }

  if (email === "") {
    emailError.innerText = "Email is required";
    return;
  }

  if (password.length < 6) {
    passwordError.innerText = "Password must be at least 6 characters";
    return;
  }

  if (password !== confirmPassword) {
    confirmPasswordError.innerText = "Passwords do not match";
    return;
  }

  // Store user in localStorage
  let user = {
    name: name,
    email: email,
    password: password
  };

  localStorage.setItem("user", JSON.stringify(user));

  alert("Signup Successful ✅");

  // Redirect to login
  window.location.href = "login.html";
}

// LOGIN FUNCTION
function login() {
  let email = document.getElementById("loginEmail").value.trim();
  let password = document.getElementById("loginPassword").value.trim();

  let emailError = document.getElementById("loginEmailError");
  let passwordError = document.getElementById("loginPasswordError");

  // Reset errors
  emailError.innerText = "";
  passwordError.innerText = "";

  if (email === "") {
    emailError.innerText = "Enter email";
    return;
  }

  if (password === "") {
    passwordError.innerText = "Enter password";
    return;
  }

  // Get stored user
  let storedUser = JSON.parse(localStorage.getItem("user"));

  if (!storedUser) {
    alert("No account found. Please signup first ❌");
    return;
  }

  // Check credentials
  if (email === storedUser.email && password === storedUser.password) {
    alert("Login Successful ✅");

    // Save login session
    localStorage.setItem("isLoggedIn", "true");

    // Redirect
    window.location.href = "dashboard.html";
  } else {
    alert("Invalid Email or Password ❌");
  }
}

// LOGOUT FUNCTION
function logout() {
  localStorage.removeItem("isLoggedIn");
  alert("Logged out successfully");
  window.location.href = "login.html";
}

// PROTECT DASHBOARD
function checkAuth() {
  let isLoggedIn = localStorage.getItem("isLoggedIn");

  if (!isLoggedIn) {
    alert("Please login first ❌");
    window.location.href = "login.html";
  }
}