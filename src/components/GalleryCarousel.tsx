import Slider from "react-slick";
import { motion } from "framer-motion";
import "./GalleryCarousel.css";

import img1 from "../assets/gallery1.webp";
import img2 from "../assets/gallery2.webp";
import img3 from "../assets/gallery3.webp";
import img4 from "../assets/gallery4.webp";
import img5 from "../assets/gallery5.webp";
import img6 from "../assets/gallery6.webp";
import img7 from "../assets/gallery7.webp";

export default function GalleryCarousel() {
  const images = [
    { src: img1, caption: "Smash" },
    { src: img4, caption: "Dynamic group training sessions" },
    { src: img5, caption: "Focused One-on-One Coaching" },
    { src: img6, caption: "Perfecting the Footwork" },
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 700,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    pauseOnHover: true,
    arrows: true,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
  };

  return (
    <motion.section
      className="gallery-carousel"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <h2>Our Coaching Moments</h2>

      <div className="carousel-container">
        <Slider {...settings}>
          {images.map((img, i) => (
            <div key={i} className="slide">
              <img src={img.src} alt={img.caption} />
              <p className="caption">{img.caption}</p>
            </div>
          ))}
        </Slider>
      </div>
    </motion.section>
  );
}

// Custom arrow components
function SampleNextArrow(props: any) {
  const { onClick } = props;
  return (
    <div className="arrow next" onClick={onClick}>
      ❯
    </div>
  );
}

function SamplePrevArrow(props: any) {
  const { onClick } = props;
  return (
    <div className="arrow prev" onClick={onClick}>
      ❮
    </div>
  );
}
