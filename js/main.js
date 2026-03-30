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

  // delay بسيط بين كل icon
  setTimeout(move, index * 300);
});