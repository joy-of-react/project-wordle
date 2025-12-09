import React from "react";

function Banner({ status, tries, correctAnswer }) {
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
    </div>
  );
}

export default Banner;
