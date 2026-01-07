// const track = document.getElementById("carouselTrack");
// const nextBtn = document.getElementById("nextBtn");
// const prevBtn = document.getElementById("prevBtn");

// let index = 0;
// const cardWidth = 315;
// const maxIndex = 6 - 3;

// nextBtn.addEventListener("click", () => {
//   if (index < maxIndex) {
//     index++;
//     track.style.transform = `translateX(-${index * cardWidth}px)`;
//   }
// });

// prevBtn.addEventListener("click", () => {
//   if (index > 0) {
//     index--;
//     track.style.transform = `translateX(-${index * cardWidth}px)`;
//   }
// });

// const menuBtn = document.querySelector(".menu-btn");
// const navbar = document.querySelector(".navbar");

// menuBtn.addEventListener("click", () => {
//   navbar.classList.toggle("active");
// });

const track = document.getElementById("carouselTrack");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

let index = 0;
const cardWidth = 315;
const totalCards = 6;
const visibleCards = 3;
const maxIndex = totalCards - visibleCards;

function updateCarousel() {
  track.style.transform = `translateX(-${index * cardWidth}px)`;
}

nextBtn.addEventListener("click", () => {
  if (index < maxIndex) {
    index++;
  } else {
    index = 0;
  }
  updateCarousel();
});

prevBtn.addEventListener("click", () => {
  if (index > 0) {
    index--;
  } else {
    index = maxIndex;
  }
  updateCarousel();
});

setInterval(() => {
  if (index < maxIndex) {
    index++;
  } else {
    index = 0;
  }
  updateCarousel();
}, 2000);

const menuBtn = document.querySelector(".menu-btn");
const navbar = document.querySelector(".navbar");

menuBtn.addEventListener("click", () => {
  navbar.classList.toggle("active");
});