document.addEventListener("DOMContentLoaded", function() {

  if (window.location.href.includes("login.html")) {
    const form = document.querySelector("form");

    form.addEventListener("submit", function(e) {
      e.preventDefault(); // Stop page reload

      const email = document.getElementById("username").value.trim();
      const password = document.getElementById("password").value.trim();

      if (!email || !password) {
        alert("Please fill all fields!");
        return;
      }

      // Get users from localStorage
      const users = JSON.parse(localStorage.getItem("users")) || [];

      // Check credentials
      const validUser = users.find(u => u.email === email && u.password === password);

      if (validUser) {
        alert(`Login successful! Welcome ${validUser.fullname}`);
        form.reset();
        // Save logged-in user info in localStorage (optional)
        localStorage.setItem("loggedInUser", JSON.stringify(validUser));
        window.location.href = "item.html"; // redirect to items page
      } else {
        alert("Invalid email or password!");
      }
    });
  }

});
