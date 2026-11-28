
import { useState, useEffect } from "react";
import "./App.css";

import GameBoard from "./components/GameBoard";
import Keyboard from "./components/Keyboard";

// List of possible 5-letter words
const WORDS = [
  "APPLE",
  "GRAPE",
  "CHAIR",
  "PLANT",
  "BREAD",
  "HOUSE",
  "WATER",
  "LIGHT",
  "SMILE",
  "MOUSE",
  "TIGER",
  "CLOUD",
  "BEACH",
  "HEART",
  "DREAM",
  "STONE",
  "TRAIN",
  "EARTH",
  "SWEET",
  "FRUIT",
];

function getRandomWord() {
  return WORDS[Math.floor(Math.random() * WORDS.length)];
}

function App() {
  const [solutionWord, setSolutionWord] = useState(getRandomWord);
  const [currentGuess, setCurrentGuess] = useState("");
  const [pastGuesses, setPastGuesses] = useState([]);
  const [gameStatus, setGameStatus] = useState("IN_PROGRESS");
  const [message, setMessage] = useState("");
  const [keyStatuses, setKeyStatuses] = useState({});

  // Evaluate the letters of the submitted guess
  function evaluateGuess(guess) {
    const result = Array(5).fill("absent");
    const remaining = solutionWord.split("");

    // Check correct letters and positions
    for (let i = 0; i < 5; i++) {
      if (guess[i] === solutionWord[i]) {
        result[i] = "correct";
        remaining[i] = null;
      }
    }

    // Check letters present in different positions
    for (let i = 0; i < 5; i++) {
      if (result[i] === "correct") continue;

      const index = remaining.indexOf(guess[i]);

      if (index !== -1) {
        result[i] = "present";
        remaining[index] = null;
      }
    }

    return result;
  }

  // Handle physical and virtual keyboard input
  function handleKey(key) {
    if (gameStatus !== "IN_PROGRESS") return;

    // Delete the last letter
    if (key === "BACKSPACE") {
      setCurrentGuess((prev) => prev.slice(0, -1));
      setMessage("");
      return;
    }

    // Submit the guess
    if (key === "ENTER") {
      submitGuess();
      return;
    }

    // Accept alphabetical letters up to 5 characters
    if (/^[A-Z]$/.test(key) && currentGuess.length < 5) {
      setCurrentGuess((prev) => prev + key);
      setMessage("");
    }
  }

  // Submit and evaluate the guess
  function submitGuess() {
    if (gameStatus !== "IN_PROGRESS") return;

    if (currentGuess.length !== 5) {
      setMessage("Enter 5 letters.");
      return;
    }

    const result = evaluateGuess(currentGuess);

    const newGuess = {
      word: currentGuess,
      result: result,
    };

    const updatedGuesses = [...pastGuesses, newGuess];

    setPastGuesses(updatedGuesses);
    setCurrentGuess("");
    setMessage("");

    // Update keyboard colors
    setKeyStatuses((prev) => {
      const updated = { ...prev };

      currentGuess.split("").forEach((letter, i) => {
        const status = result[i];
        const oldStatus = updated[letter];

        if (
          status === "correct" ||
          (status === "present" && oldStatus !== "correct") ||
          (!oldStatus && status === "absent")
        ) {
          updated[letter] = status;
        }
      });

      return updated;
    });

    // Check win condition
    if (currentGuess === solutionWord) {
      setGameStatus("WON");
    }
    // Check loss condition
    else if (updatedGuesses.length === 6) {
      setGameStatus("LOST");
    }
  }

  // Listen to physical keyboard events
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Backspace") {
        event.preventDefault();
        handleKey("BACKSPACE");
      } else if (event.key === "Enter") {
        handleKey("ENTER");
      } else if (/^[a-zA-Z]$/.test(event.key)) {
        handleKey(event.key.toUpperCase());
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [currentGuess, pastGuesses, gameStatus, keyStatuses, solutionWord]);

  // Restart the game with a new random word
  function restartGame() {
    setCurrentGuess("");
    setPastGuesses([]);
    setGameStatus("IN_PROGRESS");
    setKeyStatuses({});
    setMessage("");
    setSolutionWord(getRandomWord());
  }

  return (
    <div className="app">
      <header>
        <h1>WORDLE</h1>
      </header>

      <GameBoard
        guesses={pastGuesses}
        currentGuess={currentGuess}
      />

      <p className="message">{message}</p>

      <Keyboard
        onKey={handleKey}
        keyStatuses={keyStatuses}
      />

      {/* Game Over Modal */}
      {gameStatus !== "IN_PROGRESS" && (
        <div className="modal">
          <div className="modal-content">
            <h2>
              {gameStatus === "WON"
                ? "Congratulations!"
                : "Game Over!"}
            </h2>

            <p>
              {gameStatus === "WON"
                ? "You guessed the correct word!"
                : `The correct word was ${solutionWord}.`}
            </p>

            <button
              className="restart"
              onClick={restartGame}
            >
              Play Again
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
