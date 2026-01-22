import { range } from "../../utils";
import { WORD_LENGTH } from "../../constants";

export function Guess({ guess, isActive }) {
	return (
		<p className={`guess ${isActive && "active"}`}>
			{guess
				? guess.map(({letter, status}, lIdx) => (
						<span key={lIdx} className={`cell ${status}`}>
							{letter}
						</span>
				  ))
				: range(0, WORD_LENGTH).map((_, lIdx) => (
						<span key={lIdx} className="cell"></span>
				  ))}
		</p>
	);
}
