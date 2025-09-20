// Check login state and update navbar
function updateNavbar() {
  const user = JSON.parse(localStorage.getItem("currentUser"));
  const profileContainer = document.getElementById("profile-container");
  const profileName = document.getElementById("profile-name");
  const signinLink = document.getElementById("signin-link");
  const signupLink = document.getElementById("signup-link");
  const logoutBtn = document.getElementById("logout-btn");

  if (user && profileContainer) {
    profileContainer.style.display = "flex";
    profileName.textContent = user.name;
    if (signinLink) signinLink.parentElement.style.display = "none";
    if (signupLink) signupLink.parentElement.style.display = "none";

    if (logoutBtn) {
      logoutBtn.onclick = () => {
        localStorage.removeItem("currentUser");
        window.location.href = "index.html";
      };
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  updateNavbar();

  // Handle Sign Up
  const signupForm = document.getElementById("signup-form");
  if (signupForm) {
    signupForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("signup-name").value.trim();
      const email = document.getElementById("signup-email").value.trim().toLowerCase();
      const password = document.getElementById("signup-password").value;

      let users = JSON.parse(localStorage.getItem("users") || "[]");
      if (users.find((u) => u.email === email)) {
        alert("Email already registered. Please sign in.");
        return;
      }

      const newUser = { name, email, password };
      users.push(newUser);
      localStorage.setItem("users", JSON.stringify(users));
      localStorage.setItem("currentUser", JSON.stringify(newUser));

      alert("Sign Up successful! Welcome, " + name);
      window.location.href = "index.html";
    });
  }

  // Handle Sign In
  const signinForm = document.getElementById("signin-form");
  if (signinForm) {
    signinForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("signin-email").value.trim().toLowerCase();
      const password = document.getElementById("signin-password").value;

      let users = JSON.parse(localStorage.getItem("users") || "[]");
      const user = users.find((u) => u.email === email && u.password === password);

      if (!user) {
        alert("Invalid email or password.");
        return;
      }

      localStorage.setItem("currentUser", JSON.stringify(user));
      alert("Welcome back, " + user.name);
      window.location.href = "index.html";
    });
  }
});


document.addEventListener("DOMContentLoaded", () => {
  const signupForm = document.getElementById("signup-form");
  const signinForm = document.getElementById("signin-form");

  if (signupForm) {
    signupForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Account created successfully!");
      window.location.href = "index.html";
    });
  }

  if (signinForm) {
    signinForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Signed in successfully!");
      window.location.href = "index.html";
    });
  }
});
