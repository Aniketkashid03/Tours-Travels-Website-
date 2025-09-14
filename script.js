function validateLogin(event) {
    event.preventDefault();
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;
    const errorMsg = document.getElementById("error-msg");
  
    // Simple hardcoded login
    if (user === "admin" && pass === "1234") {
      localStorage.setItem("loggedIn", true);
      window.location.href = "booking agency.html";
    } else {
      errorMsg.textContent = "Invalid username or password";
    }
  }

  
  