const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const username = document.getElementById("username").value;
  const role = document.getElementById("role").value;
  const password = document.getElementById("password").value;

  if (role === "admin" && username === "admin" && password === "admin123") {
    localStorage.setItem("currentUser", "Admin");

    window.location.href = "admin-dashboard.html";
  } else if (
    role === "manager" &&
    username === "manager" &&
    password === "manager123"
  ) {
    localStorage.setItem("currentUser", "Manager");

    window.location.href = "manager-dashboard.html";
  } else {
    message.textContent = "Invalid username or password. Please try again.";
  }
});
