import { useEffect, useState } from 'react';
import { formatTime } from '../utils/helper.js';

const sampleQuestions = [
  {
    question: 'HTML digunakan untuk apa?',
    correctAnswer: 'Membuat struktur halaman web',
    answers: [
      'Membuat struktur halaman web',
      'Mengatur database',
      'Mengedit video',
      'Menghapus server'
    ]
  },
  {
    question: 'React.js termasuk library untuk bagian apa?',
    correctAnswer: 'Frontend',
    answers: ['Backend', 'Frontend', 'Database', 'Server']
  },
  {
    question: 'localStorage digunakan untuk apa?',
    correctAnswer: 'Menyimpan data di browser',
    answers: [
      'Menyimpan data di browser',
      'Mengubah desain laptop',
      'Menghapus internet',
      'Membuat email otomatis'
    ]
  }
];

function Quiz({ user, onFinish, onLogout }) {
  const [questions, setQuestions] = useState(sampleQuestions);
  const [currentNumber, setCurrentNumber] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [answered, setAnswered] = useState(0);
  const [timeLeft, setTimeLeft] = useState(120);
  const [loading, setLoading] = useState(false);

  // TODO 1:
  // Ganti sampleQuestions dengan data dari API Open Trivia DB.
  // Buat function getQuestions(), lalu panggil di useEffect.
  // Endpoint contoh: https://opentdb.com/api.php?amount=10&type=multiple

  // TODO 2:
  // Tambahkan fitur resume dengan localStorage.
  // Simpan currentNumber, correct, wrong, answered, timeLeft, dan questions.
  // Saat halaman dibuka ulang, ambil lagi datanya dari localStorage.

  useEffect(() => {
    if (timeLeft <= 0) {
      saveResult();
      onFinish();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((previousTime) => previousTime - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  function saveResult() {
    const result = {
      totalQuestion: questions.length,
      answered: answered,
      correct: correct,
      wrong: wrong
    };

    localStorage.setItem('quizResult', JSON.stringify(result));
  }

  function chooseAnswer(answer) {
    const currentQuestion = questions[currentNumber];

    if (answer === currentQuestion.correctAnswer) {
      setCorrect(correct + 1);
    } else {
      setWrong(wrong + 1);
    }

    setAnswered(answered + 1);

    if (currentNumber + 1 < questions.length) {
      setCurrentNumber(currentNumber + 1);
    } else {
      const finalResult = {
        totalQuestion: questions.length,
        answered: answered + 1,
        correct: answer === currentQuestion.correctAnswer ? correct + 1 : correct,
        wrong: answer === currentQuestion.correctAnswer ? wrong : wrong + 1
      };

      localStorage.setItem('quizResult', JSON.stringify(finalResult));
      onFinish();
    }
  }

  if (loading) {
    return (
      <div className="container">
        <h2>Loading soal...</h2>
      </div>
    );
  }

  const currentQuestion = questions[currentNumber];

  return (
    <div className="container">
      <div className="top-row">
        <p>Halo, {user}</p>
        <button className="small-button" onClick={onLogout}>Logout</button>
      </div>

      <div className="info-box">
        <p>Timer: {formatTime(timeLeft)}</p>
        <p>Soal: {currentNumber + 1} / {questions.length}</p>
        <p>Dijawab: {answered}</p>
      </div>

      <h2>{currentQuestion.question}</h2>

      <div className="answer-list">
        {currentQuestion.answers.map((answer, index) => (
          <button
            key={index}
            className="answer-button"
            onClick={() => chooseAnswer(answer)}
          >
            {answer}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Quiz;
