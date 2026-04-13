import "./OnGame.css"
import { useState, useRef } from "react"

const OnGame = ({ 
  inputLetter, 
  word, 
  category, 
  letters, 
  guessedLetters, 
  wrongLetters, 
  guesses, 
  score 
}) => {
  const letterInputRef = useRef(null);
  const [letter, setLetter] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    inputLetter(letter);
    setLetter("");

    letterInputRef.current.focus(); // continua com o pointer focado nas letras
  }

  return (
    <div className="OnGame">
      <p className="points">
        <span>Pontuação: {score} </span> 
      </p>
      <h1>Adivinhe a palvra</h1>
      <h3 className="tip">
        Dica da palavra: <span>{category}</span>
      </h3>
      <p>Você ainda tem {guesses} tentativas</p>
      
      <div className="wordContainer">
        {letters.map((letter, i) => (
          guessedLetters.includes(letter) ? (
            <span key={i} className="letterSquare">{letter}</span>
          ) : (
            <span key={i} className="blankSquare"></span>
          )
        ))}
      </div>

      <div className="letterContainer">
        <p>Tente adivinhar uma letra: </p> 
        <form onSubmit={handleSubmit}>
          <input 
          type="text" 
          name="letter" 
          maxLength="1" required 
          onChange={(e) => setLetter(e.target.value)}
          value={letter}
          ref={letterInputRef}
          />
          <button>Enviar</button>
        </form>
      </div>

      <div className="wrongLettersContainer">
        <p>Letras já utilizadas: </p>
        {wrongLetters.map((letter, i) => (
          <span key={i}>{letter}, </span>
        ))}
      </div>

    </div>
  )
}

export default OnGame