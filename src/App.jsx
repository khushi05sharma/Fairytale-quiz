import React from "react";
import "./App.css";
import { HashRouter, Routes, Route } from "react-router-dom";
import StartPage from "./StartPage";
import QuizPage from "./QuizPage";

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<StartPage />} />
        <Route path="/quiz" element={<QuizPage />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
