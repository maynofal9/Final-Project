
import { IoIosArrowForward } from "react-icons/io";
import { IoIosArrowBack } from "react-icons/io";
import { Link } from "react-router-dom"; // Corrected import
import "./best.css";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "../ThemeContext";


function BestPro({ items }) {
     const { isDarkMode } = useTheme();
  const sliderRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const numSlides = items.length;

  const scrollLeft = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? numSlides - 1 : prevIndex - 1));
    updateTransform();
  };

  const scrollRight = () => {
    setCurrentIndex((prevIndex) => (prevIndex === numSlides - 1 ? 0 : prevIndex + 1));
    updateTransform();
  };

  const updateTransform = () => {
    if (sliderRef.current) {
      const sliderWidth = sliderRef.current.offsetWidth;
      const slideWidth = sliderWidth / numSlides; // Calculate width of each slide
      const translateX = -currentIndex * slideWidth; // Calculate translateX in pixels
      sliderRef.current.style.transform = `translateX(${translateX}px)`;
    }
  };


  useEffect(() => {
    updateTransform();
  }, [currentIndex, numSlides]);

  return (
    <div className={`best ${isDarkMode?"dark":""}`}>
      <div className="button">
        <button onClick={scrollLeft}><IoIosArrowBack /></button>
        <button onClick={scrollRight}><IoIosArrowForward /></button>
      </div>
      <div className="sliders" ref={sliderRef}>
        {items.map((item, index) => (
          <div className="slide" key={index}>
            <img src={item.img} alt={item.dis || ""} /> {/* Added alt text, handle empty dis */}
            <div className="details">
              <div><h3>{item.dis || "Untitled"}</h3> {/* Handle empty dis */}
              <p>{item.details || ""}</p></div> {/* Handle empty details */}
              <Link to={item.demo}>
                <img src="../../../public/assets/imges/Icon (3).svg" alt="Demo" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BestPro;
