let eyeicon = document.getElementById("eyeicon");
let password = document.getElementById("password");

let eyeicon2 = document.getElementById("eyeicon2");
let confirmPassword = document.getElementById("confirm");

eyeicon.onclick = function () {
  if (password.type == "password") {
    password.type = "text";
    eyeicon.src = "../FOTO/eye.png";
  } else {
    password.type = "password";
    eyeicon.src = "../FOTO/eye-slash.png";
  }
};

eyeicon2.onclick = function () {
  if (confirmPassword.type == "password") {
    confirmPassword.type = "text";
    eyeicon2.src = "../FOTO/eye.png";
  } else {
    confirmPassword.type = "password";
    eyeicon2.src = "../FOTO/eye-slash.png";
  }
};
