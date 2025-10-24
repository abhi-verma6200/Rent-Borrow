document.addEventListener("DOMContentLoaded", function() {

  if (window.location.href.includes("register.html")) {
    const form = document.querySelector("form");

    form.addEventListener("submit", function(e) {
      e.preventDefault();

      const fullname = document.getElementById("fullname").value.trim();
      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value.trim();
      const confirmPassword = document.getElementById("confirmPassword").value.trim();

      if (!fullname || !email || !password || !confirmPassword) {
        alert("Please fill all fields!");
        return;
      }

      if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
      }

      let users = JSON.parse(localStorage.getItem("users")) || [];

      if (users.some(u => u.email === email)) {
        alert("Email already registered!");
        return;
      }

      users.push({ fullname, email, password });
      localStorage.setItem("users", JSON.stringify(users));

      alert("Registration successful! You can now login.");
      form.reset();
      window.location.href = "login.html";
    });
  }

});
