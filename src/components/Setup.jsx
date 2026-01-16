import { useState } from "react";
import "./Setup.css";

function Setup({
  setPage,
  setQuestionCount,
  setCategory,
  setDifficulty,
  setType,
}) {
  const [count, setCount] = useState(10);
  const [cat, setCat] = useState("");
  const [diff, setDiff] = useState("");
  const [qType, setQType] = useState("");

  const handleSubmit = () => {
    setQuestionCount(count);
    setCategory(cat);
    setDifficulty(diff);
    setType(qType);
    setPage("quiz");
  };

  return (
    <div className="setup-container">
      <h1 className="setup-title">Quiz Setup</h1>

      <div className="form-group">
        <label className="form-label">
          Number of Questions:
          <select className="form-select" value={count} onChange={e => setCount(e.target.value)}>
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={15}>15</option>
          </select>
        </label>
      </div>

      <div className="form-group">
        <label className="form-label">
          Category:
          <select className="form-select" value={cat} onChange={e => setCat(e.target.value)}>
            <option value="">Any Category</option>
            <option value="9">General Knowledge</option>
            <option value="18">Science: Computers</option>
            <option value="20">Mythology</option>
            <option value="21">Sports</option>
          </select>
        </label>
      </div>

      <div className="form-group">
        <label className="form-label">
          Difficulty:
          <select className="form-select" value={diff} onChange={e => setDiff(e.target.value)}>
            <option value="">Any Difficulty</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </label>
      </div>

      <div className="form-group">
        <label className="form-label">
          Type:
          <select className="form-select" value={qType} onChange={e => setQType(e.target.value)}>
            <option value="">Any Type</option>
            <option value="multiple">Multiple Choice</option>
            <option value="boolean">True / False</option>
          </select>
        </label>
      </div>

      <button className="start-button" onClick={handleSubmit}>
        Start Quiz
      </button>
    </div>
  );
}

export default Setup;
