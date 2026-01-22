export function Banner({ answer, guessCount, isWon }) {
	return (
		<>
			{isWon ? (
				<div className="happy banner">
					<p>
						<strong>Congratulations!</strong> Got it in{" "}
						<strong>{guessCount} guesses.</strong>
					</p>
				</div>
			) : (
				<div className="sad banner">
					<p>
						Sorry, the correct answer is <strong>{answer}</strong>.
					</p>
				</div>
			)}
		</>
	);
}
