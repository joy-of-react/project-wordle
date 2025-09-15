import React from 'react';

import Game from '../Game';
import Header from '../Header';
import {range} from '../../utils.js'
import {NUM_OF_GUESSES_ALLOWED} from '../../constants.js'
import {checkGuess} from '../../game-helpers.js'

const GUESS_LENGTH = 5;

function canFillCell(guesses, curRow){
  return guesses.length > curRow
}

function loadCellType(guesses, row, col){
  if (guesses.length > row && guesses[row]['guessType'] && guesses[row]['guessType'][col]) {
    return `cell ${guesses[row]['guessType'][col]['status']}`
  }
  return "cell"
}


function App() {
  const [guesses, setGuesses] = React.useState([])
  // console.log(`cell ${guesses[0]['guessType'][0]['status']}`)

  return (
    <div className="wrapper">
      <Header />
      <div className="game-wrapper">
        <div className="guess-results">
          {range(NUM_OF_GUESSES_ALLOWED).map((row) => {
            return (
              <p key={row} className="guess">
                {range(GUESS_LENGTH).map((col) => {
                  const guessType = loadCellType(guesses, row, col)
                  const key=Math.random()
                  return(
                    <span key={key} className={guessType}>
                      {canFillCell(guesses, row) ? guesses[row]['guess'][col] : undefined}
                    </span>
                  )
                })}
              </p>
            )
          })}
        </div>
        <Game guesses={guesses} setGuesses={setGuesses}/>
      </div>
    </div>
  );
}

export default App;
