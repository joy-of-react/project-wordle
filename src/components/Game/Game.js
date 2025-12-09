import { useState } from "react";

import { checkGuess } from "../../game-helpers";
import GameInput from "../GuessInput";
import GameOverBanner from "../GameOverBanner";
import Guess from "../Guess";
import Keyboard from "../Keyboard";
import { range, sample } from "../../utils";
import { WORDS } from "../../data";
import { EMPTY_GUESS, NUM_OF_GUESSES_ALLOWED } from "../../constants";

function Game() {
  const [answer, setAnswer] = useState(() => {
    // Pick a random word on every pageload.
    const newAnswer = sample(WORDS);

    // To make debugging easier, we'll log the solution in the console.
    console.info({ newAnswer });

    return newAnswer;
  });

  const [guesses, setGuesses] = useState(
    range(NUM_OF_GUESSES_ALLOWED).map(() => {
      return {
        letters: EMPTY_GUESS,
        id: crypto.randomUUID(),
      };
    })
  );

  const [currentGuess, setCurrentGuess] = useState(0);
  const [winState, setWinState] = useState("");
  const [guessedLetters, setGuessedLetters] = useState([]);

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
    const newLetters = { ...guessedLetters };

    guessResults.forEach((charData) => {
      newLetters[charData.letter] = charData.status;
    });

    setGuesses(newGuesses);
    setCurrentGuess((prevNumOfGuesses) => prevNumOfGuesses + 1);
    setGuessedLetters(newLetters);
    updateWinState(guess);
  };

  const updateWinState = (lastGuess) => {
    if (lastGuess === answer) {
      setWinState("happy");
    } else if (currentGuess + 1 >= NUM_OF_GUESSES_ALLOWED) {
      setWinState("sad");
    }
  };

  const handleRestart = () => {
    const newAnswer = sample(WORDS);
    console.info({ newAnswer });
    setAnswer(newAnswer);
    setGuesses(
      range(NUM_OF_GUESSES_ALLOWED).map(() => ({
        letters: EMPTY_GUESS,
        id: crypto.randomUUID(),
      }))
    );
    setCurrentGuess(0);
    setWinState("");
    setGuessedLetters([]);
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
        disabled={currentGuess >= NUM_OF_GUESSES_ALLOWED || winState !== ""}
      />
      {winState ? (
        <GameOverBanner
          status={winState}
          tries={currentGuess}
          correctAnswer={answer}
          handleRestart={handleRestart}
        />
      ) : null}
      <Keyboard guessedLetters={guessedLetters} />
    </>
  );
}

export default Game;
