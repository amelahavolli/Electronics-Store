const formaLogin = document.getElementById("forma-login");

formaLogin.addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  document.getElementById("gabim-email").textContent = "";
  document.getElementById("gabim-password").textContent = "";
  document.getElementById("sukses").textContent = "";

  let kaGabime = false;

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    document.getElementById("gabim-email").textContent =
      "Please enter a valid email.";
    kaGabime = true;
  }

  if (password === "") {
    document.getElementById("gabim-password").textContent =
      "Please enter your password.";
    kaGabime = true;
  } else if (password.length < 8) {
    document.getElementById("gabim-password").textContent =
      "Password must be at least 8 characters.";
    kaGabime = true;
  }

  if (!kaGabime) {
    document.getElementById("sukses").textContent = "Login successful!";
    formaLogin.reset();
  }
});