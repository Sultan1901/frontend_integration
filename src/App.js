import './App.css';
import { useState } from 'react';
import axios from 'axios';

function App() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const login = () => {
    axios
      .post('http://localhost:3333', {
        username: username,
        password: password,
      })
      .then(function (response) {
        console.log(response);
      })
      .catch(function (error) {
        console.log(error);
      });
  };

  return (
    <div className="App">
      <header className="App-header">
        <h2>login</h2>
        <input
          onChange={(e) => {
            setUsername(e.target.value);
          }}
          placeholder="username"
          value={username}
        ></input>
        <input
          onChange={(e) => {
            setPassword(e.target.value);
          }}
          value={password}
          placeholder="password"
        ></input>
        <button
          onClick={() => {
            login();
          }}
        >
          press
        </button>
      </header>
    </div>
  );
}

export default App;
