import React from 'react';
import GuessInput from "./GuessInput";
import LostBanner from './LostBanner';
import WonBanner from './WonBanner';

import { sample } from '../../utils';
import { WORDS } from '../../data';
import { NUM_OF_GUESSES_ALLOWED } from '../../constants';

import GuessResults from './GuessResults';

// Pick a random word on every pageload.
const answer = sample(WORDS);
// To make debugging easier, we'll log the solution in the console.
console.info({ answer });

function Game() {
  const [guessList, setGuessList] = React.useState([]);
  const [ gameStatus, setGameStatus ] = React.useState('running');

  const numOfAttempts = guessList.length;
  const updateGuessList = (guess) => {
    const nextGuesses = [...guessList, guess];
    if(guess === answer) {
      setGameStatus('won');
    } else if (nextGuesses.length >= NUM_OF_GUESSES_ALLOWED) {
      setGameStatus('lost');
    }
    setGuessList(nextGuesses);
  };

  return (
    <>
    {gameStatus}
      <GuessResults guessList={guessList} answer={answer} />
      <GuessInput disabled={gameStatus !== 'running'} handleSubmitGuess={updateGuessList} />
      
      {gameStatus === 'won' && (<WonBanner numOfGuesses={numOfAttempts} />)}
      {gameStatus === 'lost' && (<LostBanner answer={answer} />)}
     
    </>
    );
}

export default Game;
