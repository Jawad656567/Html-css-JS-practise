
  let slideIndex = 0;
  const slides = document.getElementsByClassName("slides");

  function showSlide(index) {
    for (let i = 0; i < slides.length; i++) {
      slides[i].style.display = "none";
    }
    slides[index].style.display = "block";
  }

  function changeSlide(n) {
    slideIndex += n;
    if (slideIndex >= slides.length) slideIndex = 0;
    if (slideIndex < 0) slideIndex = slides.length - 1;
    showSlide(slideIndex);
  }

  function autoSlide() {
    slideIndex++;
    if (slideIndex >= slides.length) slideIndex = 0;
    showSlide(slideIndex);
    setTimeout(autoSlide, 5000); // change every 5 seconds
  }

  // Initial call
  showSlide(slideIndex);
  autoSlide();

