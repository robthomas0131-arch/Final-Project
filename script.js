// Feature 1: Display today's date
const dateDisplay = document.getElementById("dateDisplay");
if (dateDisplay) {
  const today = new Date();
  dateDisplay.textContent = today.toDateString();
}

// Feature 2: Contact form validation
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const errorMessage = document.getElementById("errorMessage");
    const successMessage = document.getElementById("successMessage");

    errorMessage.textContent = "";
    successMessage.textContent = "";

    if (name === "" || email === "" || message === "") {
      errorMessage.textContent = "Please fill out all fields.";
      return;
    }

    if (!email.includes("@")) {
      errorMessage.textContent = "Please enter a valid email address.";
      return;
    }

    successMessage.textContent = "Message sent successfully!";
    contactForm.reset();
  });
}