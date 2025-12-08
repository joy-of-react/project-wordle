function Guess({ guess }) {
  return (
    <p className="guess">
      {guess.label.split("").map((char, index) => (
        <span key={`${guess.id}-${index}`} className="cell">
          {char}
        </span>
      ))}
    </p>
  );
}

export default Guess;
