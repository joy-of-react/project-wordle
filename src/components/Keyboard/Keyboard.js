import React from "react";

function Keyboard({ guessedLetters }) {
  const topRow = "QWERTYUIOP".split("");
  const middleRow = "ASDFGHJKL".split("");
  const bottomRow = "ZXCVBNM".split("");

  const getKeyClass = (letter) => {
    const status = guessedLetters[letter];
    return status ? `cell keyboard-key ${status}` : "cell keyboard-key";
  };

  return (
    <div className="keyboard">
      <div className="keyboard-row">
        {topRow.map((letter) => (
          <button className={getKeyClass(letter)} key={letter}>
            {letter}
          </button>
        ))}
      </div>
      <div className="keyboard-row">
        {middleRow.map((letter) => (
          <button className={getKeyClass(letter)} key={letter}>
            {letter}
          </button>
        ))}
      </div>
      <div className="keyboard-row">
        {bottomRow.map((letter) => (
          <button className={getKeyClass(letter)} key={letter}>
            {letter}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Keyboard;
