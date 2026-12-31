import { useState } from "react";
import "./ImageCarousel.css";

const ImageCarousel = ({ images }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const totalSlides = images.length;
  if (totalSlides === 0) return null;

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((currentSlide + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (currentSlide - 1 + totalSlides) % totalSlides
    );
  };

  return (
    <div className="carousel-container">
      <div className="carousel-wrapper">
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt=""
            className="carousel-slide"
            style={{ transition: "transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)" }}
          />
        ))}
      </div>

      <button
        className="carousel-arrow prev"
        onClick={prevSlide}
        aria-label="Previous slide"
      >
        &leftarrow;
      </button>
      <button
        className="carousel-arrow next"
        onClick={nextSlide}
        aria-label="Next slide"
      >
        &rarr;
      </button>

      <div className="carousel-dots">
        {Array.from({ length: totalSlides }, (_, i) => (
          <button
            key={i}
            className={`carousel-dot ${i === currentSlide ? "active" : ""}`}
            onClick={() => goToSlide(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default ImageCarousel;