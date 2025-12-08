function Guess({ guess }) {
  return (
    <p className="guess">
      {guess.letters.map((charData, index) => (
        <span
          key={`${guess.id}-${index}`}
          className={`cell ${charData.status}`}
        >
          {charData.letter}
        </span>
      ))}
    </p>
  );
}

export default Guess;
