import { useEffect, useState } from 'react';

function Result({ onRestart, onLogout }) {
  const [result, setResult] = useState({
    totalQuestion: 0,
    answered: 0,
    correct: 0,
    wrong: 0
  });

  useEffect(() => {
    const savedResult = localStorage.getItem('quizResult');

    if (savedResult) {
      setResult(JSON.parse(savedResult));
    }
  }, []);

  function restartQuiz() {
    localStorage.removeItem('quizResult');
    localStorage.removeItem('quizProgress');
    onRestart();
  }

  return (
    <div className="container">
      <h1>Hasil Kuis</h1>

      <div className="result-card">
        <p>Total soal: {result.totalQuestion}</p>
        <p>Jumlah dijawab: {result.answered}</p>
        <p>Jawaban benar: {result.correct}</p>
        <p>Jawaban salah: {result.wrong}</p>
      </div>

      <button onClick={restartQuiz}>Ulangi Kuis</button>
      <button className="logout-button" onClick={onLogout}>Logout</button>
    </div>
  );
}

export default Result;
