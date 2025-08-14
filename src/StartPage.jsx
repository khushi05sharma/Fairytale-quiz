import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./StartPage.css";

const StartPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const createStars = () => {
      const starsContainer = document.querySelector(".stars");
      for (let i = 0; i < 100; i++) {
        const star = document.createElement("div");
        star.className = "star";
        star.style.left = Math.random() * 100 + "vw";
        star.style.top = Math.random() * 100 + "vh";
        star.style.animationDuration = Math.random() * 3 + 2 + "s";
        star.style.animationDelay = Math.random() * 5 + "s";
        starsContainer.appendChild(star);
      }
    };
    createStars();
  }, []);

  return (
    <div className="start-page">
      <div className="stars"></div>
      <div className="card">
        <h1 className="title">
          Fairy Tale <br /> Quiz
        </h1>
        <button className="start-button" onClick={() => navigate("/quiz")}>
          Start
        </button>
      </div>
    </div>
  );
};

export default StartPage;
