import React from "react";
import { sample, range } from "../../utils";
import { WORDS } from "../../data";
import { NUM_OF_GUESSES_ALLOWED, WORD_LENGTH } from "../../constants";
import { checkGuess } from "../../game-helpers";
import { Banner } from "./Banner";
import { Guess } from "./Guess";

// Pick a random word on every pageload.
const answer = sample(WORDS);
// To make debugging easier, we'll log the solution in the console.
console.info({ answer });

function Game() {
	const [newGuess, setNewGuess] = React.useState("");
	const [guessCount, setGuessCount] = React.useState(0);
	const [guesses, setGuesses] = React.useState(
		range(0, NUM_OF_GUESSES_ALLOWED).map(() => null),
	);
	const [isWon, setIsWon] = React.useState(false);

	function isGameRunning() {
		return !isWon && guessCount + 1 <= NUM_OF_GUESSES_ALLOWED;
	}

	function handleSubmit(event) {
		event.preventDefault();

		if (!isGameRunning()) {
			return;
		}

		if (newGuess.length !== WORD_LENGTH) {
			window.alert(`Guesses must be exactly ${WORD_LENGTH} letters long`);
			setNewGuess("");
			return;
		}

		if (newGuess.toUpperCase() === answer) {
			setIsWon(true);
		} else if (guessCount + 1 === NUM_OF_GUESSES_ALLOWED) {
			setIsWon(false);
		}

		const updatedGuesses = [...guesses];
		updatedGuesses[guessCount] = checkGuess(newGuess, answer);
		setGuesses(updatedGuesses);
		setGuessCount(guessCount + 1);
		setNewGuess("");
	}

	return (
		<>
			{!isGameRunning() && (
				<Banner answer={answer} guessCount={guessCount} isWon={isWon} />
			)}
			<div className="guess-results">
				{guesses.map((guess, gIdx) => (
					<Guess key={gIdx} guess={guess} isActive={gIdx + 1 === guessCount} />
				))}
			</div>
			<form className="guess-input-wrapper" onSubmit={handleSubmit}>
				<label htmlFor="guess-input">Enter guess:</label>
				<input
					id="guess-input"
					type="text"
					value={newGuess}
					pattern="[a-zA-Z]{5}"
					title="5 letter word"
					onChange={(event) => {
						setNewGuess(event.target.value);
					}}
					disabled={!isGameRunning()}
				/>
			</form>
		</>
	);
}

export default Game;
