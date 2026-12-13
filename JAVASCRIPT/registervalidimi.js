const forma = document.getElementById("forma");

forma.addEventListener("submit", function (e) {
  e.preventDefault();

  const username = document.getElementById("fullname").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirm = document.getElementById("confirm").value;
  const country = document.getElementById("country").value;
  const gjinia = document.querySelector('input[name="gender"]:checked');
  const terms = document.getElementById("terms").checked;

  document.getElementById("gabim-username").textContent = "";
  document.getElementById("gabim-email").textContent = "";
  document.getElementById("gabim-password").textContent = "";
  document.getElementById("gabim-confirm").textContent = "";
  document.getElementById("gabim-shteti").textContent = "";
  document.getElementById("gabim-gjinia").textContent = "";
  document.getElementById("gabim-terms").textContent = "";
  document.getElementById("sukses").textContent = "";

  let kaGabime = false;

  if (!/^[A-Za-z0-9_]{3,}$/.test(username)) {
    document.getElementById("gabim-username").textContent =
      "Username: at least 3 characters (letters, numbers or _).";
    kaGabime = true;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    document.getElementById("gabim-email").textContent =
      "Please enter a valid email.";
    kaGabime = true;
  }

  if (!/^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(password)) {
    document.getElementById("gabim-password").textContent =
      "At least 8 characters, with letters and numbers.";
    kaGabime = true;
  }

  if (confirm === "" || confirm !== password) {
    document.getElementById("gabim-confirm").textContent =
      "Passwords do not match.";
    kaGabime = true;
  }

  if (country === "") {
    document.getElementById("gabim-shteti").textContent =
      "Please select a country.";
    kaGabime = true;
  }

  if (!gjinia) {
    document.getElementById("gabim-gjinia").textContent =
      "Please select a gender.";
    kaGabime = true;
  }

  if (!terms) {
    document.getElementById("gabim-terms").textContent =
      "You must accept the terms.";
    kaGabime = true;
  }

  if (!kaGabime) {
    document.getElementById("sukses").textContent =
      "Registration completed successfully!";
    forma.reset();
  }
});
