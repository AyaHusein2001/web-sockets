import { useEffect } from "react";
import "./App.css";
import { io } from "socket.io-client";
import Input from "./components/Input";
import { useState } from "react";
function App() {
  const [score, setScore] = useState({});
  const [allScores, setAllScores] = useState([]);

  const socket = io("http://localhost:3000");
  function connectSocket() {
    socket.on("connect", (response) => {
      console.log(response);
     
    });
  }
  function handleInput(e) {
    let { name, value } = e.target;
    let currentObj = { [name]: value };
    setScore((prev) => {
      return { ...prev, ...currentObj };
    });

  }
  function sendScore() {
    socket.emit("score", score);
     socket.on("playerScores", (scores) => {
        setAllScores(scores);
      });
  }
  useEffect(() => {
    connectSocket();
  }, []);
  return (
    <>
      <h1>React Multiplayer Dashboard</h1>
      <Input
        name={"name"}
        handleInput={handleInput}
        placeholder={"Enter Your Name"}
      />
      <Input
        name={"score"}
        handleInput={handleInput}
        placeholder={"Enter Your Score"}
      />
      <button className="send-scores" onClick={sendScore}>Send Score</button>
      {
        allScores?.map((score) => {
          return (
            <div key={score.name}>
              <p>{score.name}</p>
              <p>{score.score}</p>
            </div>
          );
        })
      }
    </>
  );
}

export default App;
