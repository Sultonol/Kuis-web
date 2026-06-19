import { useState } from 'react';

function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  function submitLogin(event) {
    event.preventDefault();

    if (username === '' || password === '') {
      alert('Username dan password harus diisi');
      return;
    }

    onLogin(username);
  }

  return (
    <div className="container">
      <h1>Simple Quiz App</h1>
      <p className="center-text">Silakan login untuk mulai mengerjakan kuis.</p>

      <form onSubmit={submitLogin}>
        <label>Username</label>
        <input
          type="text"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          placeholder="Masukkan username"
        />

        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Masukkan password"
        />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
