// here we state global variables

const articles = Array.from(document.getElementsByClassName("carouselArt"));
const btnLeft = document.getElementById("carouselBtnLeft");
const btnRight = document.getElementById("carouselBtnRight");
const carouselMain = document.getElementById("carouselMain");
const themeToggle = document.getElementById("themeToggle");

const updateThemeToggle = () => {
  const isDarkMode = document.body.classList.contains("dark-mode");
  themeToggle.textContent = isDarkMode ? "☀️ Light mode" : "🌙 Dark mode";
  themeToggle.setAttribute("aria-pressed", isDarkMode);
  themeToggle.setAttribute("aria-label", `Switch to ${isDarkMode ? "light" : "dark"} mode`);
};

document.body.classList.toggle("dark-mode", localStorage.getItem("theme") === "dark");
updateThemeToggle();

themeToggle.addEventListener("click", () => {
  const isDarkMode = document.body.classList.toggle("dark-mode");
  localStorage.setItem("theme", isDarkMode ? "dark" : "light");
  updateThemeToggle();
});

let artInFocus;

const featureArt = (i) => {
  artInFocus = String(i);
  articles.forEach((art) => {
    const isInFocus = art.dataset.artid === artInFocus;
    art.classList.toggle("inFocusArt", isInFocus);
    art.classList.toggle("outOfFocusArt", !isInFocus);
    art.querySelector(".carouselHeading").setAttribute("aria-pressed", isInFocus);
  });

  btnLeft.disabled = artInFocus === "1";
  btnLeft.classList.toggle("btnDisabled", btnLeft.disabled);
  btnRight.disabled = artInFocus === String(articles.length);
  btnRight.classList.toggle("btnDisabled", btnRight.disabled);
};

const reserveCarouselHeight = () => {
  const focusedArticle = artInFocus;
  const originalTransitions = articles.map((art) => {
    const image = art.querySelector("img");
    const transitions = [art.style.transition, image.style.transition];
    art.style.transition = "none";
    image.style.transition = "none";
    return transitions;
  });
  let maxHeight = 0;

  carouselMain.style.minHeight = "0";
  articles.forEach((art) => {
    featureArt(art.dataset.artid);
    maxHeight = Math.max(maxHeight, carouselMain.scrollHeight);
  });
  featureArt(focusedArticle);
  articles.forEach((art, index) => {
    const image = art.querySelector("img");
    art.style.transition = originalTransitions[index][0];
    image.style.transition = originalTransitions[index][1];
  });
  carouselMain.style.minHeight = `${maxHeight}px`;
};

const moveCarousel = (direction) => {
  const nextArticle = Number(artInFocus) + (direction === "next" ? 1 : -1);
  featureArt(nextArticle);
};

// only pages that have a carousel get the buttons wired up
if (btnLeft && btnRight) {
  articles.forEach((art) => {
    const headingButton = art.querySelector(".carouselHeading");
    headingButton.addEventListener("click", () => featureArt(art.dataset.artid));
  });

  btnLeft.addEventListener("click", () => moveCarousel("prev"));
  btnRight.addEventListener("click", () => moveCarousel("next"));

  const pageForArticle = {
    1: "page_one",
    2: "page_two",
    3: "page_three",
    4: "page_four",
    5: "page_five",
  };
  const initialArticle = articles.find((art) => pageForArticle[art.dataset.artid] === document.body.id);
  featureArt(initialArticle?.dataset.artid || articles.find((art) => art.classList.contains("inFocusArt")).dataset.artid);
  reserveCarouselHeight();

  let resizeFrame;
  window.addEventListener("resize", () => {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(reserveCarouselHeight);
  });
  window.addEventListener("load", reserveCarouselHeight, { once: true });
}
