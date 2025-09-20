const arrows = document.querySelectorAll(".arrow");
const movieWrappers = document.querySelectorAll(".movie-list-wrapper");

arrows.forEach((arrow, i) => {
  const wrapper = movieWrappers[i];
  const movieItems = wrapper.querySelectorAll(".movie-list-item");
  const gap = 20;
  let clickCounter = 0;

  arrow.addEventListener("click", () => {
    const visibleItems = Math.floor(wrapper.offsetWidth / movieItems[0].offsetWidth);
    const scrollAmount = movieItems[0].offsetWidth + gap;

    if (clickCounter < movieItems.length - visibleItems) {
      wrapper.scrollBy({ left: scrollAmount, behavior: "smooth" });
      clickCounter++;
    } else {
      wrapper.scrollTo({ left: 0, behavior: "smooth" });
      clickCounter = 0;
    }
  });
});


// -------------------------
// NAVBAR / SIDEBAR MOVIES CLICK
// -------------------------
const homeLink = document.getElementById("home-link");
const moviesLink = document.getElementById("movies-link");
const homeSection = document.getElementById("home-section");
const moviesSection = document.getElementById("movies-section");

if (moviesLink && moviesSection) {
    moviesLink.addEventListener("click", e => {
        e.preventDefault();
        if (homeSection) homeSection.style.display = "none";
        moviesSection.style.display = "block";
        window.scrollTo({ top: moviesSection.offsetTop - 50, behavior: "smooth" }); // offset for navbar
    });
}

if (homeLink && homeSection) {
    homeLink.addEventListener("click", e => {
        e.preventDefault();
        if (moviesSection) moviesSection.style.display = "none";
        homeSection.style.display = "block";
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

// -------------------------
// DARK/LIGHT TOGGLE
// -------------------------
const toggleBall = document.querySelector(".toggle-ball");
const toggleItems = document.querySelectorAll(
  ".container, .movie-list-title, .navbar-container, .sidebar, .left-menu-icon, .toggle"
);

if (toggleBall) {
    toggleBall.addEventListener("click", () => {
        toggleItems.forEach(item => item.classList.toggle("active"));
        toggleBall.classList.toggle("active");
    });
}


document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("search-input");
  const searchBtn = document.getElementById("search-btn");
  const clearBtn = document.getElementById("clear-btn");
  const movies = document.querySelectorAll(".movie-list-item");

  // Search function
  searchBtn.addEventListener("click", () => {
    const query = searchInput.value.toLowerCase().trim();

    if (query === "") {
      movies.forEach(movie => movie.style.display = "block");
      return;
    }

    movies.forEach(movie => {
      const title = movie.querySelector(".movie-list-item-title").textContent.toLowerCase();
      const desc = movie.querySelector(".movie-list-item-desc").textContent.toLowerCase();

      if (title.includes(query) || desc.includes(query)) {
        movie.style.display = "block";  // keep matching
      } else {
        movie.style.display = "none";   // hide non-matching
      }
    });
  });

  // Clear function
  clearBtn.addEventListener("click", () => {
    searchInput.value = "";
    movies.forEach(movie => movie.style.display = "block");
  });
});
