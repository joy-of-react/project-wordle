import React from 'react';

import { sample } from '../../utils';
import { WORDS } from '../../data';
import { checkGuess } from '../../game-helpers';

// Pick a random word on every pageload.
const answer = sample(WORDS);

// To make debugging easier, we'll log the solution in the console.
console.info({ answer });

function Game({guesses, setGuesses}) {
  const [newGuess, setNewGuess] = React.useState("");
  const [gameStatus, setGameStatus] = React.useState(null); // null, 'won', 'lost'
  
  return (
    <>
      {gameStatus === 'won' && (
        <div className="happy banner">
          <p>
            <strong>Congratulations!</strong> Got it in
            <strong> {guesses.length}!</strong>.
          </p>
        </div>
      )}
      {gameStatus === 'lost' && (
        <div className="sad banner">
          <p>Sorry, the correct answer is <strong>{answer}</strong>.</p>
        </div>
      )}

      <form 
      className="guess-input-wrapper"
      onSubmit={(event) => {
        event.preventDefault()
        if(newGuess.length === 5 && gameStatus === null){
          console.log({newGuess})
          const guessResult = checkGuess(newGuess, answer)
          const curGuesses = [...guesses, {id: Math.random(), guess: newGuess, guessType: guessResult}]
          setGuesses(curGuesses)
          setNewGuess("")

          // Check win/lose conditions
          if (curGuesses.length <= 6 && guessResult.every(cell => cell.status === 'correct')) {
            setGameStatus('won')
          } else if (curGuesses.length >= 6) {
            setGameStatus('lost')
          }
        } else if(gameStatus !== null) {
          console.log("Game is over!")
        } else {
          console.log("Invalid guess, must be 5 letters")
        }
      }}
    >
      <label htmlFor="guess-input">
        Enter guess:
      </label>
      <input
        disabled={gameStatus}
        id="guess-input" 
        type="text"
        value={newGuess}
        onChange={(event) => {
          const guess = event.target.value.toUpperCase()
          setNewGuess(guess)
        }}
      />
    </form>
    </>
  );
}

export default Game;
