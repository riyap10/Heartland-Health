import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const cardsRef = useRef([]);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, (index + 1) * 150);
        } else {
          entry.target.classList.remove('visible');
        }
      });
    }, { threshold: 0.5 });

    cardsRef.current.forEach((card) => {
      observer.observe(card);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  const slides = [
    {
      title: "Symptom Checker",
      content: "Our innovative Symptom Checker allows you to describe your symptoms through voice input. Based on your description, we recommend appropriate specialists, ensuring you receive targeted medical advice quickly and efficiently.",
      link: "/symptom-checker",
      buttonText: "Try Now",
      imgSrc: "src/stethoscope.png"
    },
    {
      title: "Facility Finder",
      content: "Navigate healthcare options with ease using our Facility Finder. Specify your medical needs, distance preferences, and location to discover nearby healthcare facilities and specialists. We provide detailed information to help you make informed decisions about your healthcare.",
      link: "/facility-finder",
      buttonText: "Find Facilities",
      imgSrc: "src/mapmarker.png"
    },
    {
      title: "Resources",
      content: "Access a comprehensive range of resources tailored to rural healthcare challenges. From educational materials on preventive care to updates on local healthcare initiatives, we empower you with knowledge to make informed healthcare choices.",
      link: "/resources",
      buttonText: "Explore Resources",
      imgSrc: "src/resources.png"
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="main-content">
      <div className="home-container">
        <div className="intro-section">
          <h1>We are Heartland Health</h1>
          <p>Your dedicated guide to improving healthcare access and equity in rural communities!</p>
          <Link to="/symptom-checker">
            <button className="get-started-btn">Get Started</button>
          </Link>
        </div>
        <div className="image-section">
          <img src="src/elderly1.jpeg" alt="Healthcare" />
        </div>
      </div>
      <div className="why-we-care-container">
        <h2>Why We Care</h2>
        <div className="cards-container">
          <div ref={(el) => cardsRef.current.push(el)} className="card">
            <img src="src/disparity1.png" alt="Card 1" />
            <h3>Addressing Disparities</h3>
            <p>Rural areas often experience significant healthcare disparities, such as fewer healthcare providers, increased travel times to access care, and limited availability of specialized services. Enhancing rural healthcare access and equity ensures universal access to essential medical care, regardless of geographic location.</p>
          </div>
          <div ref={(el) => cardsRef.current.push(el)} className="card">
            <img src="src/enhanced.png" alt="Card 2" />
            <h3>Enhancing Health Outcomes</h3>
            <p>Timely and appropriate medical care can significantly improve health outcomes. By facilitating easier access to healthcare facilities and specialists, we can help reduce the prevalence of untreated or poorly managed conditions.</p>
          </div>
          <div ref={(el) => cardsRef.current.push(el)} className="card">
            <img src="src/community.png" alt="Card 3" />
            <h3>Promoting Community Well-being</h3>
            <p>By ensuring that rural communities have access to necessary healthcare services, we contribute to the economic and social stability of these areas. Healthy individuals are more likely to contribute positively to their communities, fostering growth and resilience.</p>
          </div>
        </div>
      </div>
      <div className="how-we-help-container">
        <h2>How We Help</h2>
        <div className="slideshow-container">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`slide ${index === currentSlide ? 'visible' : ''}`}
            >
              <div className="text">
                <h3>{slide.title}</h3>
                <p>{slide.content}</p>
                <Link to={slide.link}>
                  <button className="get-started-btn">{slide.buttonText}</button>
                </Link>
              </div>
              <img src={slide.imgSrc} alt={slide.title} />
            </div>
          ))}
          <div className="navigation">
            <button className="prev" onClick={prevSlide}>&#10094;</button>
            <button className="next" onClick={nextSlide}>&#10095;</button>
          </div>
          <div className="dots">
            {slides.map((_, index) => (
              <span
                key={index}
                className={`dot ${index === currentSlide ? 'active' : ''}`}
                onClick={() => setCurrentSlide(index)}
              ></span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
