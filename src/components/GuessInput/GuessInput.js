import { useState } from "react";

function GameInput({ handleGuess }) {
  const [guess, setGuess] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();
    console.log("submitted with: ", guess);
    handleGuess(guess);
    setGuess("");
  };

  return (
    <form className="guess-input-wrapper" onSubmit={onSubmit}>
      <label htmlFor="guess-input">Enter guess:</label>
      <input
        id="guess-input"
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
