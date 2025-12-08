import { useState } from "react";

import { checkGuess } from "../../game-helpers";
import GameInput from "../GuessInput";
import Guess from "../Guess";
import { range, sample } from "../../utils";
import { WORDS } from "../../data";
import { EMPTY_GUESS, NUM_OF_GUESSES_ALLOWED } from "../../constants";

// Pick a random word on every pageload.
const answer = sample(WORDS);
// To make debugging easier, we'll log the solution in the console.
console.info({ answer });

function Game() {
  const [guesses, setGuesses] = useState(
    range(NUM_OF_GUESSES_ALLOWED).map(() => {
      return {
        letters: EMPTY_GUESS,
        id: crypto.randomUUID(),
      };
    })
  );

  const [currentGuess, setCurrentGuess] = useState(0);

  const handleGuess = (guess) => {
    if (currentGuess >= NUM_OF_GUESSES_ALLOWED) {
      return;
    }

    const guessResults = checkGuess(guess, answer);

    const newGuesses = [...guesses];
    newGuesses[currentGuess] = {
      ...newGuesses[currentGuess],
      letters: guessResults,
    };
    setGuesses(newGuesses);
    setCurrentGuess((prevNumOfGuesses) => prevNumOfGuesses + 1);
  };

  return (
    <>
      <div className="guess-results">
        {guesses.map((guess) => (
          <Guess guess={guess} key={guess.id} />
        ))}
      </div>
      <GameInput
        handleGuess={handleGuess}
        disabled={currentGuess >= NUM_OF_GUESSES_ALLOWED}
      />
    </>
  );
}

export default Game;
