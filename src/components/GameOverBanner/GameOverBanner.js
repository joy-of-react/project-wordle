import React from "react";

function GameOverBanner({ correctAnswer, handleRestart, status, tries }) {
  const bannerClass = `${status} banner`;

  let message = null;
  if (status === "happy") {
    message = (
      <>
        <strong>Congratulations!</strong> Got it in{" "}
        <strong>{tries} guesses</strong>.
      </>
    );
  } else if (status === "sad") {
    message = (
      <>
        Sorry, the correct answer is <strong>{correctAnswer}</strong>.
      </>
    );
  }

  return (
    <div className={bannerClass}>
      <p>{message}</p>
      <button className="restart-button" onClick={handleRestart}>
        Restart Game
      </button>
    </div>
  );
}

export default GameOverBanner;
