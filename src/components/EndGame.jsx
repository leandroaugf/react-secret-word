import "./EndGame.css"

const EndGame = ({ retry, score }) => {
  return (
    <div>
      <h1>Fim de jogo!</h1>
      <h3>A sua pontuação foi <span>{score}</span></h3>
      <button onClick={retry}>começar o jogo</button>
    </div>
  )
}

export default EndGame;