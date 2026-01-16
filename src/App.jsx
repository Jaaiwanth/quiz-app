import { useState } from "react";
import "./App.css";
import Landing from "./components/Landing";
import Setup from "./components/Setup";
import Quiz from "./components/Quiz";
import Result from "./components/Result";

function App() {
  const [page, setPage] = useState("landing");

  const [questionCount, setQuestionCount] = useState(10);
  const [category, setCategory] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [type, setType] = useState("");

  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});

  return (
    <>
      {page === "landing" && <Landing setPage={setPage} />}

      {page === "setup" && (
        <Setup
          setPage={setPage}
          setQuestionCount={setQuestionCount}
          setCategory={setCategory}
          setDifficulty={setDifficulty}
          setType={setType}
        />
      )}

      {page === "quiz" && (
        <Quiz
          setPage={setPage}
          questionCount={questionCount}
          category={category}
          difficulty={difficulty}
          type={type}
          questions={questions}
          setQuestions={setQuestions}
          setAnswers={setAnswers}
        />
      )}

      {page === "result" && (
        <Result
          setPage={setPage}
          questions={questions}
          answers={answers}
        />
      )}
    </>
  );
}

export default App;
