if (document.getElementById("registerForm")) {
  document.getElementById("registerForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let pass = document.getElementById("password").value;
    let confirm = document.getElementById("confirm").value;

    if (pass !== confirm) {
      document.getElementById("regMsg").innerHTML = "Passwords do not match!";
      document.getElementById("regMsg").style.color = "red";
      return;
    }

    document.getElementById("regMsg").innerHTML = "Registration Successful!";
    document.getElementById("regMsg").style.color = "green";
  });
}

// Login Validation
if (document.getElementById("loginForm")) {
  document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();
    let email = document.getElementById("loginEmail").value;
    let pass = document.getElementById("loginPassword").value;

    if (!email || !pass) {
      document.getElementById("loginMsg").innerHTML = "All fields are required!";
      return;
    }

    document.getElementById("loginMsg").innerHTML = "Login Successful!";
    document.getElementById("loginMsg").style.color = "green";
  });
}
