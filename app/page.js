"use client";

import { Fragment } from 'react';
import { useState } from "react";
import Carousel from "react-bootstrap/Carousel";
import { Container } from "react-bootstrap";
import Header from './components/Header';
import Footer from './components/Footer';
import TestimonialsCards from './components/TestimonialsCards';


export default function Home() {
  const [index, setIndex] = useState(0);
  const slides = [
    {
      img: "/banner-img.jpg",
    },
    {
      img: "/banner-img2.jpg",
    },
    {
      img: "/banner-img5.jpg",
    },
    {
      img: "/New-NIKE-Pster.jpeg",
    }
  ];
  return (
    <Fragment>
      <div>
        <Header />
      </div>
      <Container fluid className="mt-3">
        <div style={{ position: "relative" }}>
          <Carousel
            activeIndex={index}
            onSelect={(selectedIndex) => setIndex(selectedIndex)}
            indicators={false}
            controls={true}
            interval={3000}
            pause={false}
            fade
          >
            {slides.map((slide, i) => (
              <Carousel.Item key={i}>
                <img
                  className="w-100 rounded-1"
                  src={slide.img}
                  style={{
                    height: "400px",
                    objectFit: "cover",
                    filter: "brightness(1.0)",
                  }}
                />
              </Carousel.Item>
            ))}
          </Carousel>
          <div
            style={{
              position: "absolute",
              bottom: "15px",
              left: "50%",
              transform: "translateX(-50%)",
              display: "flex",
              gap: "10px",
              background: "rgba(0,0,0,0.3)",
              padding: "6px 12px",
              borderRadius: "20px",
              backdropFilter: "blur(6px)",
            }}
          >
            {slides.map((_, i) => (
              <span
                key={i}
                onClick={() => setIndex(i)}
                style={{
                  width: i === index ? "14px" : "10px",
                  height: "10px",
                  borderRadius: "50%",
                  backgroundColor: i === index ? "#000000" : "#685656",
                  transition: "all 0.3s ease",
                  cursor: "pointer",
                }}
              />
            ))}
          </div>
        </div>
      </Container>
      <Container>
        <TestimonialsCards/>
      </Container>
      <Footer />
    </Fragment>
  );
}
