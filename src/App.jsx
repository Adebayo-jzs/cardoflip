
import { useState, useEffect } from 'react'
// import './App.css'
import Card from './components/Card'

const cardImages = [
  { "src": "🚀", matched: false },
  { "src": "🌟", matched: false },
  { "src": "🎮", matched: false },
  { "src": "💎", matched: false },
  { "src": "🔥", matched: false },
  { "src": "⚡", matched: false },
  { "src": "❤️", matched: false },
  { "src": "🎶", matched: false }
]

function App() {
  const [cards, setCards] = useState([])
  const [time, setTime] = useState(0)
  const [gameActive, setGameActive] = useState(false)
  const [isRevealing, setIsRevealing] = useState(false)
  const [choiceOne, setChoiceOne] = useState(null)
  const [choiceTwo, setChoiceTwo] = useState(null)
  const [disabled, setDisabled] = useState(false)

  // shuffle cards
  const shuffleCards = () => {
    const shuffledCards = [...cardImages, ...cardImages]
      .sort(() => Math.random() - 0.5)
      .map((card) => ({ ...card, id: Math.random() }))

    setChoiceOne(null)
    setChoiceTwo(null)
    setCards(shuffledCards)
    setTime(0)
    setGameActive(false)

    // Preview Mode
    setIsRevealing(true)
    setDisabled(true)
    setTimeout(() => {
      setIsRevealing(false)
      setDisabled(false)
    }, 3000) // Show for 5 seconds
  }

  // handle a choice
  const handleChoice = (card) => {
    if (disabled) return;
    if (!gameActive) setGameActive(true)
    choiceOne ? setChoiceTwo(card) : setChoiceOne(card)
  }

  // compare 2 selected cards
  useEffect(() => {
    if (choiceOne && choiceTwo) {
      setDisabled(true)
      if (choiceOne.src === choiceTwo.src) {
        setCards(prevCards => {
          return prevCards.map(card => {
            if (card.src === choiceOne.src) {
              return { ...card, matched: true }
            } else {
              return card
            }
          })
        })
        resetTurn()
      } else {
        setTimeout(() => resetTurn(), 1000)
      }
    }
  }, [choiceOne, choiceTwo])

  // Timer logic
  useEffect(() => {
    let interval = null;
    if (gameActive) {
      interval = setInterval(() => {
        setTime(prevTime => prevTime + 1)
      }, 1000)
    } else {
      clearInterval(interval)
    }
    return () => clearInterval(interval)
  }, [gameActive])

  // Check for win
  useEffect(() => {
    if (cards.length > 0 && cards.every(card => card.matched)) {
      setGameActive(false)
    }
  }, [cards])

  // reset choices
  const resetTurn = () => {
    setChoiceOne(null)
    setChoiceTwo(null)
    setDisabled(false)
  }

  // start a new game automatically
  useEffect(() => {
    shuffleCards()
  }, [])

  return (
    <div className="App" >
      <h1>Cardoflip</h1>
      <button onClick={shuffleCards}>New Game</button>

      <div className="card-grid">
        {cards.map(card => (
          <Card
            key={card.id}
            card={card}
            handleChoice={handleChoice}
            flipped={card === choiceOne || card === choiceTwo || card.matched || isRevealing}
            disabled={disabled}
          />
        ))}
      </div>
      <p>Time: {time}s</p>
    </div>
  )
}

export default App
