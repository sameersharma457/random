import React, { useEffect, useState } from "react";
import "./styles.css";

const images = [
  "IMG-20240510-160038.jpg",
  "IMG-20250402-WA0042.jpg",
  "IMG-20240530-WA0055.jpg",
  "IMG-20241224-WA0020.jpg",
  "IMG-20241224-WA0049.jpg",
  "IMG-20250328-WA0010.jpg",
  "IMG-20250328-WA0013(1).jpg",
  "IMG-20250404-WA0022.jpg",
  "IMG-20240328-101139.jpg",
  "IMG-20240408-094639.jpg"
];

const messages = [
  "You’re my favorite kind of forever 💞",
  "Every moment with you feels like magic ✨",
  "You’re the reason behind my happiest smiles 😘",
  "My heart found its rhythm in you 💖",
  "If kisses were stars, I’d give you the galaxy 🌌",
  "You make ordinary days feel extraordinary 💫",
  "I still fall for you every single day ❤️",
  "You are my today and all of my tomorrows 💍"
];

const App = () => {
  const [currentImage, setCurrentImage] = useState(0);
  const [currentMessage, setCurrentMessage] = useState(0);

  // Falling hearts animation
  useEffect(() => {
    const createHeart = () => {
      const heart = document.createElement("div");
      heart.classList.add("heart");
      heart.textContent = ["💖", "❤️", "💕", "💞", "💓"][Math.floor(Math.random() * 5)];
      heart.style.left = Math.random() * 100 + "vw";
      heart.style.animationDuration = 5 + Math.random() * 5 + "s";
      document.body.appendChild(heart);
      setTimeout(() => heart.remove(), 8000);
    };
    const interval = setInterval(createHeart, 600);
    return () => clearInterval(interval);
  }, []);

  // Slideshow logic
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  // Message rotation
  useEffect(() => {
    const messageTimer = setInterval(() => {
      setCurrentMessage((prev) => (prev + 1) % messages.length);
    }, 3000);
    return () => clearInterval(messageTimer);
  }, []);

  // Position pattern
  const messagePositions = [
    "top-left", "top-right",
    "bottom-left", "bottom-right",
    "left-center", "right-center",
    "bottom-left", "bottom-right"
  ];

  return (
    <div className="app-container">
      <h1>Happy Birthday Princess ❤️</h1>
      <div className="love-photo">
        <img
          src={process.env.PUBLIC_URL + "/" + images[currentImage]}
          alt="Princess"
          className="fade-image"
        />
      </div>
      <p>Made with love by Sameer 💕</p>

      {/* Floating message */}
      <div className={`floating-message ${messagePositions[currentMessage % messagePositions.length]}`}>
        {messages[currentMessage]}
      </div>
    </div>
  );
};

export default App;
