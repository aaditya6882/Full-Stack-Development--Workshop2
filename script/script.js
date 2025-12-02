const toggle = document.getElementById("menuToggle");
const links = document.getElementById("navLinks");
const form = document.getElementById("contactForm");
const msgBox = document.getElementById("formMessage");
toggle.addEventListener("click", () => {
  links.classList.toggle("active");
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  msgBox.textContent = "";
  msgBox.style.color = "";

  if (!name) {
    msgBox.style.color = "red";
    msgBox.textContent = "Name is required.";
    return;
  }
  if (!email) {
    msgBox.style.color = "red";
    msgBox.textContent = "Email is required.";
    return;
  }
  if (!message) {
    msgBox.style.color = "red";
    msgBox.textContent = "Message is required.";
    return;
  }

  msgBox.style.color = "green";
  msgBox.textContent = "Thank you! Your message has been submitted.";
});
