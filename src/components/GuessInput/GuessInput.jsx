import { useState } from 'react'

export function GuessInput() {
  const [guess, setGuess] = useState('')

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        console.log({ guess })
      }}
    >
      <label htmlFor="guess-input">Enter guess:</label>
      <input
        type="text"
        id="guess-input"
        pattern="[a-zA-Z]{5}"
        title="5 letter word"
        required
        autoFocus
        maxLength={5}
        value={guess}
        onChange={(event) => setGuess(event.target.value.toUpperCase())}
      />
    </form>
  )
}
