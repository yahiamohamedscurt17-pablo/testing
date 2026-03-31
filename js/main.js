function toggleMode() {
  document.body.classList.toggle("dark");
}

const icons = document.querySelectorAll(".product-card i");
icons.forEach((icon, index) => {
  let position = 100;

  function move() {
    position -= 1;

    icon.style.transform = `translateX(${position}%)`;

    if (position < -100) {
      position = 100;
    }

    requestAnimationFrame(move);
  }
  setTimeout(move, index * 300);
});

const form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    // inputs
    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const subject = document.getElementById("subject");
    const message = document.getElementById("message");

    // error divs
    const nameError = document.getElementById("name-error");
    const emailError = document.getElementById("email-error");
    const subjectError = document.getElementById("subject-error");
    const messageError = document.getElementById("message-error");

    let isValid = true;

    // Reset errors
    nameError.innerText = "";
    emailError.innerText = "";
    subjectError.innerText = "";
    messageError.innerText = "";

    // Validation
    if (name.value.trim() === "") {
        nameError.innerText = "Name is required";
        isValid = false;
    }

    if (email.value.trim() === "") {
        emailError.innerText = "Email is required";
        isValid = false;
    } else if (!email.value.includes("@")) {
        emailError.innerText = "Enter a valid email";
        isValid = false;
    }

    if (subject.value.trim() === "") {
        subjectError.innerText = "Subject is required";
        isValid = false;
    }

    if (message.value.trim() === "") {
        messageError.innerText = "Message is required";
        isValid = false;
    }
    if (isValid) {
        alert("Message sent successfully ✅");

        // Reset form
        form.reset();
    }
});