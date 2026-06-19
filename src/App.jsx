import { useEffect, useState } from 'react';
import Login from './pages/Login.jsx';
import Quiz from './pages/Quiz.jsx';
import Result from './pages/Result.jsx';

function App() {
  const [page, setPage] = useState('login');
  const [user, setUser] = useState('');

  useEffect(() => {
    const savedUser = localStorage.getItem('quizUser');
    const savedProgress = localStorage.getItem('quizProgress');

    if (savedUser) {
      setUser(savedUser);

      if (savedProgress) {
        setPage('quiz');
      } else {
        setPage('quiz');
      }
    }
  }, []);

  function handleLogin(username) {
    localStorage.setItem('quizUser', username);
    setUser(username);
    setPage('quiz');
  }

  function handleLogout() {
    localStorage.removeItem('quizUser');
    localStorage.removeItem('quizProgress');
    setUser('');
    setPage('login');
  }

  function handleFinish() {
    setPage('result');
  }

  function handleRestart() {
    localStorage.removeItem('quizProgress');
    setPage('quiz');
  }

  return (
    <div>
      {page === 'login' && <Login onLogin={handleLogin} />}

      {page === 'quiz' && (
        <Quiz
          user={user}
          onFinish={handleFinish}
          onLogout={handleLogout}
        />
      )}

      {page === 'result' && (
        <Result
          onRestart={handleRestart}
          onLogout={handleLogout}
        />
      )}
    </div>
  );
}

export default App;
