// ===== Travel NZ JavaScript =====

// ----- Hamburger menu -----
// Clicking the button shows or hides the menu (on tablet and mobile)
var menuButton = document.getElementById("menu-button");
var siteNav = document.getElementById("site-nav");

menuButton.onclick = function () {
  siteNav.classList.toggle("open");
};

// ----- Slideshow -----
var slides = document.getElementsByClassName("slide");
var dots = document.getElementsByClassName("dot");
var current = 0; // number of the slide being shown (0 is the first)

// Show one slide and hide the others
function showSlide(number) {
  // Go back to the start or end if we run out of slides
  if (number >= slides.length) {
    number = 0;
  }
  if (number < 0) {
    number = slides.length - 1;
  }

  for (var i = 0; i < slides.length; i++) {
    slides[i].classList.remove("active");
    dots[i].classList.remove("active");
  }

  slides[number].classList.add("active");
  dots[number].classList.add("active");
  current = number;
}

// Only set up the slideshow on pages that have one (the Home page)
if (slides.length > 0) {

  // Arrow buttons
  document.getElementById("next-button").onclick = function () {
    showSlide(current + 1);
  };

  document.getElementById("prev-button").onclick = function () {
    showSlide(current - 1);
  };

  // Change slide by itself every 4 seconds
  setInterval(function () {
    showSlide(current + 1);
  }, 4000);
}

// ----- Tour page: Info buttons -----
// Each Info button shows or hides the extra details on its own card
var infoButtons = document.getElementsByClassName("info-button");

for (var i = 0; i < infoButtons.length; i++) {
  infoButtons[i].onclick = function () {
    // the details paragraph sits just before the button
    var extra = this.previousElementSibling;
    extra.classList.toggle("show");
  };
}

// ----- Scroll to top button (my own extra feature) -----
var topButton = document.getElementById("top-button");

// Show the button after the page is scrolled down 300px
window.onscroll = function () {
  if (window.scrollY > 300) {
    topButton.style.display = "block";
  } else {
    topButton.style.display = "none";
  }
};

// Clicking the button scrolls back to the top smoothly
topButton.onclick = function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
};
