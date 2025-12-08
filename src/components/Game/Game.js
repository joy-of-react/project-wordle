import { useState } from "react";

import { sample } from "../../utils";
import { WORDS } from "../../data";
import GameInput from "../GuessInput";

// Pick a random word on every pageload.
const answer = sample(WORDS);
// To make debugging easier, we'll log the solution in the console.
console.info({ answer });

function Game() {
  const [guesses, setGuesses] = useState([]);

  const handleGuess = (guess) => {
    setGuesses([...guesses, { label: guess, id: crypto.randomUUID() }]);
  };

  return (
    <>
      <div className="guess-results">
        {guesses.map((guess) => (
          <p key={guess.id} className="guess" >{guess.label}</p>
        ))}
      </div>
      <GameInput handleGuess={handleGuess} />
    </>
  );
}

export default Game;
