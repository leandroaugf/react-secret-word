// CSS imports
import './App.css'
// REACT imports
import { useState, useEffect, useCallback } from "react"
// DATA imports
import { wordsList } from "./data/words"
// COMPONENTS imports
import OnGame from "./components/OnGame"
import EndGame from "./components/EndGame"
import StartScreen from "./components/StartScreen"

const stages = [
  {id: 1, name: "start"},
  {id: 2, name: "onGame"},
  {id: 3, name: "end"}
]

function App() {
  const [words, setWords] = useState(wordsList);
  const [gameStage, setGameStage] = useState(stages[0].name); // inicia no stage 0 - start
  
  // ON GAME VARIABLES
  const [word, setWord] = useState("");
  const [letters, setLetters] = useState([]);
  const [category, setCategory] = useState("");

  const [score, setScore] = useState(0);
  const [guesses, setGuesses] = useState(3);
  const [wrongLetters, setWrongLetters] = useState([]);
  const [guessedLetters, setGuessedLetters] = useState([]);

  const pickGameVariables = useCallback(() => {
    // random category 
    const categories = Object.keys(words);
    const category =
      categories[Math.floor(Math.random() * categories.length)];

    
    // pick a random word
    const word = words[category][
      Math.floor(Math.random() * words[category].length)];

    return { word, category };
  }, [words])
  

  const startGame = useCallback(() => {
    const { word, category } = pickGameVariables();
    // setting amount of letters
    let letters = word.split("");
    letters = letters.map((l) => l.toLowerCase());

    // fill states
    clearLetterStates();
    setWord(word);
    setLetters(letters);
    setCategory(category);

    setGameStage(stages[1].name);
  }, [pickGameVariables]);

  const inputLetter = (letter) => {
    console.log(letter);

    const normalizedLetter = letter.toLowerCase();
    
    if( // invalid letters
      guessedLetters.includes(normalizedLetter) || 
      wrongLetters.includes(normalizedLetter)
    ) { return }
    // push letters or remove a guess
    if (letters.includes(normalizedLetter)) {
      setGuessedLetters((actualGuessedLetters) => [
        ...actualGuessedLetters, // adiciona a nova letra
        normalizedLetter,
      ])
    } else {
      setWrongLetters((actualWrongLetters) => [
        ...actualWrongLetters,
        normalizedLetter,
      ])

      setGuesses((actualGuesses) => actualGuesses-1)
    }
  };
  
  const clearLetterStates = () => {
    setWrongLetters([]);
    setGuessedLetters([]);
  }

  // GAME OVER CONDITION
  useEffect(() => {
    if (guesses <= 0) {
      //  reset states
      clearLetterStates();
      setGameStage(stages[2].name)
    }

  }, [guesses])

  // WIN CONDITION
  useEffect(() => {
    const uniqueLetters = [...new Set(letters)]; // SET : Não permite elementos repetidos ---

    if (guessedLetters.length === uniqueLetters.length) {
      setScore((actualScore) => actualScore += 100)
      setGuessedLetters([]);
      startGame();
    }

  }, [guessedLetters, letters, startGame])

  const winCondition = () => {
    setGuesses(3);
    clearLetterStates();
    setGameStage(stages[1].name)
    setScore((score) => score += 100)
  }

  const retry = () => {
    setScore(0);
    setGuesses(3);
    setGameStage(stages[0].name);
  }

  return (
    <div className="App">
      {gameStage === "start" && <StartScreen startGame={startGame} />}
      {gameStage === "onGame" && <OnGame 
        inputLetter={inputLetter} 
        word={word} 
        category={category} 
        letters={letters} 
        guessedLetters={guessedLetters}
        wrongLetters={wrongLetters}
        guesses={guesses}
        score={score}
      />}
      {gameStage === "end" && <EndGame retry={retry} score={score} />}
    </div>
  )
};

export default App
