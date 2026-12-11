var signupSection = document.getElementById("signupSection");
var signinSection = document.getElementById("signinSection");
var homeSection = document.getElementById("homeSection");

var signupForm = document.getElementById("signupForm");
var nameInput = document.getElementById("nameInput");
var emailInput = document.getElementById("emailInput");
var passwordInput = document.getElementById("passwordInput");
var signupMsg = document.getElementById("signupMsg");

var signinForm = document.getElementById("signinForm");
var loginEmail = document.getElementById("loginEmail");
var loginPassword = document.getElementById("loginPassword");
var signinMsg = document.getElementById("signinMsg");

var welcomeText = document.getElementById("welcomeText");
var logoutBtn = document.getElementById("logoutBtn");

var goToSignin = document.getElementById("goToSignin");
var goToSignup = document.getElementById("goToSignup");

var nameRegex = /^[a-zA-Z\u0600-\u06FF\s]{3,}$/;
var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
var passwordRegex = /^.{6,}$/;

var users = JSON.parse(localStorage.getItem("users")) || [];

var activeUser = JSON.parse(localStorage.getItem("activeUser"));
if (activeUser) {
  signupSection.classList.add("d-none");
  signinSection.classList.add("d-none");
  homeSection.classList.remove("d-none");
  welcomeText.textContent = "Welcome " + activeUser.name;
}

goToSignin.addEventListener("click", function (e) {
  e.preventDefault();
  signupSection.classList.add("d-none");
  signinSection.classList.remove("d-none");
  signupMsg.textContent = "";
});

goToSignup.addEventListener("click", function (e) {
  e.preventDefault();
  signinSection.classList.add("d-none");
  signupSection.classList.remove("d-none");
  signinMsg.textContent = "";
});

signupForm.addEventListener("submit", function (e) {
  e.preventDefault();

  var name = nameInput.value.trim();
  var email = emailInput.value.trim().toLowerCase();
  var password = passwordInput.value;

  if (name === "" || email === "" || password === "") {
    signupMsg.textContent = "All fields are required";
    return;
  }

  if (!nameRegex.test(name)) {
    signupMsg.textContent = "Name must be at least 3 letters";
    return;
  }

  if (!emailRegex.test(email)) {
    signupMsg.textContent = "Invalid email format";
    return;
  }

  if (!passwordRegex.test(password)) {
    signupMsg.textContent = "Password must be at least 6 characters";
    return;
  }

  for (var i = 0; i < users.length; i++) {
    if (users[i].email === email) {
      signupMsg.textContent = "Email already exists";
      return;
    }
  }

  var newUser = {
    name: name,
    email: email,
    password: password
  };

  users.push(newUser);
  localStorage.setItem("users", JSON.stringify(users));

  localStorage.setItem("lastUserName", name);
  localStorage.setItem("lastUserEmail", email);

  signupMsg.textContent = "Account created";
  signupForm.reset();

  setTimeout(function () {
    signupMsg.textContent = "";
    signupSection.classList.add("d-none");
    signinSection.classList.remove("d-none");
  }, 800);
});

signinForm.addEventListener("submit", function (e) {
  e.preventDefault();

  var email = loginEmail.value.trim().toLowerCase();
  var password = loginPassword.value;

  if (email === "" || password === "") {
    signinMsg.textContent = "Please enter email and password";
    return;
  }

  var foundUser = null;
  for (var i = 0; i < users.length; i++) {
    if (users[i].email === email && users[i].password === password) {
      foundUser = users[i];
      break;
    }
  }

  if (!foundUser) {
    signinMsg.textContent = "Wrong email or password";
    return;
  }

  localStorage.setItem("activeUser", JSON.stringify(foundUser));
  signinMsg.textContent = "Success";
  signinForm.reset();

  setTimeout(function () {
    signinMsg.textContent = "";
    signinSection.classList.add("d-none");
    homeSection.classList.remove("d-none");
    welcomeText.textContent = "Welcome " + foundUser.name;
  }, 700);
});

logoutBtn.addEventListener("click", function () {
  localStorage.removeItem("activeUser");
  homeSection.classList.add("d-none");
  signinSection.classList.remove("d-none");
});


