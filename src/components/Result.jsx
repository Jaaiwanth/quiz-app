import "./Result.css";

function Result({ setPage, questions, answers }) {
  let score = 0;

  questions.forEach((q, index) => {
    if (answers[index] === q.correct_answer) {
      score++;
    }
  });

  return (
    <div className="result-container">
      <h1 className="result-title">Result Page</h1>
      <p className="score-display">
        Your score is: {score} / {questions.length}
      </p>

      <button className="restart-button" onClick={() => setPage("setup")}>
        Restart Quiz
      </button>
    </div>
  );
}

export default Result;
