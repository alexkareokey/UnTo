const form = document.getElementById("loginForm");

form.addEventListener("submit", e => {
  e.preventDefault();

  const email = document.getElementById("email").value;

  const role = email === "admin@shop.com" ? "admin" : "user";

  localStorage.setItem("loggedIn", "true");
  localStorage.setItem("userEmail", email);
  localStorage.setItem("role", role);

  window.location.href = role === "admin" ? "admin.html" : "shop.html";
});
