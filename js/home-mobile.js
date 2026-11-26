// The image keeps its Webflow zoom. Slide its frame when it enters a phone viewport.
const mobileImage = document.querySelector(".section.about .about-image-wrap");
const mobileMotion = window.matchMedia("(max-width: 991px) and (prefers-reduced-motion: no-preference)");

if (mobileImage && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting) && mobileMotion.matches) {
      mobileImage.classList.add("training-photo-entered");
      observer.unobserve(mobileImage);
    }
  });

  function watchTrainingImage() {
    observer.disconnect();
    if (mobileMotion.matches && !mobileImage.classList.contains("training-photo-entered")) {
      observer.observe(mobileImage);
    }
  }

  watchTrainingImage();
  mobileMotion.addEventListener("change", watchTrainingImage);
}
