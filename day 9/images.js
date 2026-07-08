 const images = [
  "red spider lily.jpg",
  "red spider.jpg",
  "view red spider lily.jpg"
];

    let index = 0;
    let intervalId = null;

    function showSlide() {
      document.getElementById("slide").src = images[index];
    }

    function nextSlide() {
      index = (index + 1) % images.length;
      showSlide();
    }

    function prevSlide() {
      index = (index - 1 + images.length) % images.length;
      showSlide();
    }

    function startSlideshow() {
      if (!intervalId) {
        intervalId = setInterval(nextSlide, 2000);
      }
    }

    function stopSlideshow() {
      clearInterval(intervalId);
      intervalId = null;
    }
    showSlide();
