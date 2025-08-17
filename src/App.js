import React, { useState } from "react";
import "./styles.css";

const QUESTIONS = [
  {
    question: "2*(4+4) sonucu nedir?",
    answers: ["2", "4", "8", "16"],
    correct: 3,
  },
  {
    question: "9*9 sonucu nedir?",
    answers: ["18", "81", "80", "79"],
    correct: 1,
  },
  {
    question: "Formula 1'in 2022 şampiyonu kimdir?",
    answers: [
      "Max Verstappen",
      "Charles Leclerd",
      "Lewis Hamilton",
      "Lando Norris",
    ],
    correct: 0,
  },
  {
    question: "Formula 1 takviminde ilk sırada hangi grand prix vardır?",
    answers: [
      "Bahreyn Grand Prix",
      "Suudi Arabistan Grand Prix",
      "Avustralya Grand Prix",
      "Emilia Romagna Grand Prix",
    ],
    correct: 0,
  },
  {
    question: "Hangisi Formula 1 takımlarından değildir?",
    answers: [
      "Ford-AMG F1 Team",
      "Alfa Romeo F1 Team Orlen",
      "BWT Alpine F1 Team",
      "Oracle Red Bull Racing",
    ],
    correct: 0,
  },
];

function App() {
  return <Quiz questions={QUESTIONS} />;
}

const Quiz = ({ questions }) => {
  // KODUNUZ BURAYA GELECEK
  const [curQuestion, setCurQuestion] = useState(0);
  const [point, setPoint] = useState(0);
  const [result, setResult] = useState(0);

  const question = questions[curQuestion];

  function handleAnswer(selected) {
    if (selected === question.correct) setPoint(point + 1);

    const nextQuestion = curQuestion + 1;
    if (nextQuestion < questions.length) {
      setCurQuestion(nextQuestion);
    } else {
      setResult(true);
    }
  }

  function restart() {
    setCurQuestion(0);
    setPoint(0);
    setResult(0);
  }

  return (
    <div className="con">
      <div className="quiz">
        <h2>Quiz </h2>
        {result ? (
          <div>
            <h1>Sonuçlar</h1>
            <p>
              Doğru cevap sayısı :{point} / {questions.length}
            </p>
            <p>Skor : %{Math.round((point / questions.length) * 100)}</p>
          </div>
        ) : (
          <div>
            <h2>{questions.question}</h2>
            <ul>
              {question.answers.map((answer, index) => (
                <li key={index}>
                  <button onClick={() => handleAnswer(index)}>{answer}</button>
                </li>
              ))}
            </ul>
            <p className="count">
              Soru {curQuestion + 1} / {questions.length}
            </p>
            <div className="navigation">
              <button onClick={() => setCurQuestion(curQuestion - 1)}>
                Önceki
              </button>
              <button onClick={() => setCurQuestion(curQuestion + 1)}>
                Sonraki
              </button>
            </div>
          </div>
        )}
      </div>

      {result && (
        <div className="restart-container">
          <button onClick={restart}>Yeniden Başla</button>
        </div>
      )}
    </div>
  );
};

export default App;
