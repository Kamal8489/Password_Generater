const passbox = document.getElementById("password");

const len = 12;

const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowercase = "abcdefghijklmnopqrstuvwxyz";
const number = "0123456789";
const symbol = "@#$%^&*()_+{}|[]-=<>/?~";

const allchar = uppercase + lowercase + number + symbol;

function generate() {
  let password = "";
  password += uppercase[Math.floor(Math.random() * uppercase.length)];
  password += lowercase[Math.floor(Math.random() * lowercase.length)];
  password += number[Math.floor(Math.random() * number.length)];
  password += symbol[Math.floor(Math.random() * symbol.length)];

  while (len > password.length) {
    password += allchar[Math.floor(Math.random() * allchar.length)];
  }

  passbox.value = password;
}

function copy() {
  passbox.select();
  passbox.setSelectionRange(0, 9999);

  if (passbox.value === "") {
    alert("Click the generate button");
    return;
  }

  navigator.clipboard
    .writeText(passbox.value)
    .then(() => {
      alert("Password Copied");
    })
    .catch(() => {
      alert("Failed to copy");
    });

  passbox.value = "";
}
