import { useState } from "react";

function GameInput({ disabled, handleGuess }) {
  const [guess, setGuess] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();
    if (guess.length < 5) return;

    handleGuess(guess);
    setGuess("");
  };

  return (
    <form className="guess-input-wrapper" onSubmit={onSubmit}>
      <label htmlFor="guess-input">Enter guess:</label>
      <input
        id="guess-input"
        disabled={disabled}
        minLength={5}
        maxLength={5}
        onChange={(e) => setGuess(e.target.value.toUpperCase())}
        required
        type="text"
        value={guess}
      />
    </form>
  );
}

export default GameInput;
