import React, { useState } from "react";
import QuestionCard from "./QuestionCard";
import ProgressBar from "./ProgressBar";
import "./QuizPage.css";

const QuizPage = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [preferences, setPreferences] = useState({});

  const sampleQuestions = [
    {
      text: "Which Disney princess has a pet tiger named Rajah?",
      type: "trivia",
      options: [
        { text: "Jasmine", isCorrect: true },
        { text: "Ariel", isCorrect: false },
        { text: "Aurora", isCorrect: false },
        { text: "Belle", isCorrect: false },
      ],
    },
    {
      text: "In 'The Little Mermaid', what does Ariel trade to Ursula for legs?",
      type: "trivia",
      options: [
        { text: "Her crown", isCorrect: false },
        { text: "Her hair", isCorrect: false },
        { text: "Her voice", isCorrect: true },
        { text: "Her memories", isCorrect: false },
      ],
    },
    {
      text: "What is the name of Barbie’s younger sister who is known for her love of sports?",
      type: "trivia",
      options: [
        { text: "Skipper", isCorrect: false },
        { text: "Stacie", isCorrect: true },
        { text: "Chelsea", isCorrect: false },
        { text: "Nikki", isCorrect: false },
      ],
    },
    {
      text: "In the fairy tale 'Sleeping Beauty', how does Aurora fall into a deep sleep?",
      type: "trivia",
      options: [
        { text: "Eating a poisoned apple", isCorrect: false },
        { text: "Pricking her finger on a spinning wheel", isCorrect: true },
        { text: "Drinking a magical potion", isCorrect: false },
        { text: "Touching a cursed wand", isCorrect: false },
      ],
    },
    {
      text: "What is the name of Rapunzel's chameleon friend in 'Tangled'?",
      type: "trivia",
      options: [
        { text: "Pascal", isCorrect: true },
        { text: "Maximus", isCorrect: false },
        { text: "Flit", isCorrect: false },
        { text: "Sebastian", isCorrect: false },
      ],
    },
    {
      text: "What does Belle do in the fairy tale Beauty and the Beast?",
      type: "trivia",
      options: [
        { text: "She becomes a ballerina", isCorrect: false },
        { text: "She helps a prince break a spell", isCorrect: true },
        { text: "She saves a magical kingdom", isCorrect: false },
        { text: "She searches for a lost treasure", isCorrect: false },
      ],
    },
    {
      text: "What is the name of Barbie’s magical Pegasus in the movie 'Barbie and the Magic of Pegasus'?",
      type: "trivia",
      options: [
        { text: "Brietta", isCorrect: true },
        { text: "Celestia", isCorrect: false },
        { text: "Starfire", isCorrect: false },
        { text: "Lumina", isCorrect: false },
      ],
    },
    {
      text: "Which Disney princess disguises herself as a man to save her father?",
      type: "trivia",
      options: [
        { text: "Mulan", isCorrect: true },
        { text: "Merida", isCorrect: false },
        { text: "Pocahontas", isCorrect: false },
        { text: "Elsa", isCorrect: false },
      ],
    },
    {
      text: "In 'Beauty and the Beast,'what is the name of the teacup?",
      type: "trivia",
      options: [
        { text: "Chip", isCorrect: true },
        { text: "Potty", isCorrect: false },
        { text: "Clink", isCorrect: false },
        { text: "Teeny", isCorrect: false },
      ],
    },
    {
      text: "What is Barbie’s full name?",
      type: "trivia",
      options: [
        { text: "Barbara Jean Roberts", isCorrect: false },
        { text: "Barbara Millicent Roberts", isCorrect: true },
        { text: "Barbara Louise Roberts", isCorrect: false },
        { text: "Barbara Eleanor Roberts", isCorrect: false },
      ],
    },
    {
      text: "Which magical dress would you wear?",
      type: "preference",
      options: [
        {
          text: "Sparkling Gown",
          category: "Cinderella [ Kind, graceful, and optimistic].",
        },
        {
          text: "Floral Outfit",
          category: "Tinker Bell [ Playful, curious, and loyal to friends].",
        },
        {
          text: "Ball Dress",
          category:
            "Barbie,& Your Personality: Confident, imaginative, and multi-talented.",
        },
        {
          text: "Glittering Cape",
          category:
            "Ariel,& Your Personality: Curious, adventurous, and free-spirited.",
        },
      ],
    },
    {
      text: "What type of magical friend would you have?",
      type: "preference",
      options: [
        {
          text: "Fairy Companion",
          category: "Tinker Bell [ Playful, curious, and loyal to friends].",
        },
        {
          text: "Talking Animal",
          category: "Cinderella [ Kind, graceful, and optimistic].",
        },
        {
          text: "Magical Doll",
          category: "Barbie [ Confident, imaginative, and multi-talented].",
        },
        {
          text: "Enchanted Mirror",
          category: "Ariel [ Curious, adventurous, and free-spirited].",
        },
      ],
    },
    {
      text: "Where would you hold your royal celebration?",
      type: "preference",
      options: [
        {
          text: "Grand Castle",
          category: "Cinderella [ Kind, graceful, and optimistic].",
        },
        {
          text: "Magical Forest",
          category: "Tinker Bell [ Playful, curious, and loyal to friends].",
        },
        {
          text: "Underwater Palace",
          category: "Ariel [ Curious, adventurous, and free-spirited].",
        },
        {
          text: "Cloud Kingdom",
          category: "Barbie [ Confident, imaginative, and multi-talented].",
        },
      ],
    },
    {
      text: " What is your favorite enchanted skill?",
      type: "preference",
      options: [
        {
          text: "Singing to Birds",
          category: "Cinderella [ Kind, graceful, and optimistic].",
        },
        {
          text: "Growing Flowers",
          category: "Tinker Bell [ Playful, curious, and loyal to friends].",
        },
        {
          text: "Dancing Gracefully",
          category: "Barbie [ Confident, imaginative, and multi-talented].",
        },
        {
          text: "Casting Glittering Spells",
          category: "Ariel [ Curious, adventurous, and free-spirited].",
        },
      ],
    },
    {
      text: "What magical accessory would you choose?",
      type: "preference",
      options: [
        {
          text: "Shiny Tiara",
          category: "Cinderella [ Kind, graceful, and optimistic].",
        },
        {
          text: "Wand of Light",
          category: "Tinker Bell [ Playful, curious, and loyal to friends].",
        },
        {
          text: "Pearl Necklace",
          category: "Ariel [ Curious, adventurous, and free-spirited].",
        },
        {
          text: "Golden Slippers",
          category: "Barbie [ Confident, imaginative, and multi-talented].",
        },
      ],
    },
  ];

  const handleOptionSelect = (selectedOption) => {
    const current = sampleQuestions[currentQuestion];

    if (current.type === "trivia" && selectedOption.isCorrect) {
      setScore((prevScore) => prevScore + 1);
    }

    if (current.type === "preference") {
      setPreferences((prevPreferences) => ({
        ...prevPreferences,
        [selectedOption.category]:
          (prevPreferences[selectedOption.category] || 0) + 1,
      }));
    }

    setCurrentQuestion((prevIndex) => prevIndex + 1);
  };

  const getPreferenceResult = () => {
    const maxCategory = Object.keys(preferences).reduce((a, b) =>
      preferences[a] > preferences[b] ? a : b
    );
    return maxCategory;
  };

  return (
    <div className="quiz-page">
      <div
        className="back-page"
        style={{
          background: `url('./assets/unicorn.svg') no-repeat left top`,
          background: `url('./assets/cinderella.svg') no-repeat right bottom `,
          background: `url('./assets/shoe.svg') no-repeat left center`,
          background: `url('./assets/castle.svg') no-repeat right center`,
          background: `url('./assets/magic-wand.svg') no-repeat center center`,
          background: `url('./assets/jasmine.svg') no-repeat center center`,
          backgroundSize: "cover",
        }}
      ></div>

      {currentQuestion < sampleQuestions.length ? (
        <div className="question-with-progress">
          <QuestionCard
            question={sampleQuestions[currentQuestion]}
            onOptionSelect={handleOptionSelect}
          />
          <ProgressBar
            currentQuestion={currentQuestion + 1}
            totalQuestions={sampleQuestions.length}
          />
        </div>
      ) : (
        <div className="quiz-result">
          <h1>Quiz Completed!</h1>
          <p className="result">
            Your Trivia Score: {score} <br />
            <br /> You are most like: <strong>{getPreferenceResult()}</strong>
          </p>
        </div>
      )}
    </div>
  );
};

export default QuizPage;
