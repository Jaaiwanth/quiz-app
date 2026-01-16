import { useEffect, useState } from "react";
import "../Quiz.css";

function decodeHTML(html) {
  const txt = document.createElement("textarea");
  txt.innerHTML = html;
  return txt.value;
}

function Quiz({
  setPage,
  questionCount,
  category,
  difficulty,
  type,
  questions,
  setQuestions,
  setAnswers,
}) {
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [shuffledOptions, setShuffledOptions] = useState([]);
  const [selectedOption, setSelectedOption] = useState(null);

  useEffect(() => {
    const url =
      `https://opentdb.com/api.php?amount=${questionCount}` +
      (category ? `&category=${category}` : "") +
      (difficulty ? `&difficulty=${difficulty}` : "") +
      (type ? `&type=${type}` : "");

    fetch(url)
      .then(res => res.json())
      .then(data => {
        if (data.response_code === 0) {
          setQuestions(data.results);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [questionCount, category, difficulty, type, setQuestions]);

  useEffect(() => {
    if (!questions.length) return;

    const question = questions[currentIndex];
    const options = [
      ...question.incorrect_answers,
      question.correct_answer,
    ].sort(() => Math.random() - 0.5);

    setShuffledOptions(options);
    setSelectedOption(null); // Reset selected option for new question
  }, [currentIndex, questions]);

  if (loading) return <h2 className="loading-message">Loading questions...</h2>;
  if (!questions.length) return <h2>No questions found</h2>;

  const question = questions[currentIndex];

  const handleOptionClick = (option) => {
    setSelectedOption(option);
    setAnswers(prev => ({
      ...prev,
      [currentIndex]: option,
    }));
  };

  return (
    <div className="quiz-container">
      <h3 className="question-number">
        Question {currentIndex + 1} of {questions.length}
      </h3>

      <h2 className="question-text">{decodeHTML(question.question)}</h2>

      <div className="options-container">
        {shuffledOptions.map((option, index) => (
          <button
            key={index}
            className={`option-button ${selectedOption === option ? 'selected' : ''}`}
            onClick={() => handleOptionClick(option)}
          >
            {decodeHTML(option)}
          </button>
        ))}
      </div>

      <div className="navigation-buttons">
        <button
          className="nav-button"
          disabled={currentIndex === 0}
          onClick={() => setCurrentIndex(i => i - 1)}
        >
          Previous
        </button>

        <button
          className="nav-button"
          disabled={currentIndex === questions.length - 1}
          onClick={() => setCurrentIndex(i => i + 1)}
        >
          Next
        </button>
      </div>

      <button className="submit-button" onClick={() => setPage("result")}>
        Submit
      </button>
    </div>
  );
}

export default Quiz;
