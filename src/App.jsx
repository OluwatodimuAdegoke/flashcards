import "./App.css";
import { useState } from "react";
import { ImArrowRight, ImArrowLeft } from "react-icons/im";
const App = () => {
  var initialCards = [
    { "Lionel Messi": "./src/assets/Messi.jpeg" },
    { "Neymar Jr": "./src/assets/Neymar.jpeg" },
    { "Erling Haaland": "./src/assets/haaland.jpeg" },
    { "Didier Drogba": "./src/assets/drogba.jpeg" },
    { "Andres Iniesta": "./src/assets/iniesta.jpeg" },
    { "Kylian Mbappe": "./src/assets/mbappe.jpeg" },
    { "Marcus Rashford": "./src/assets/rashford.jpeg" },
    { "Ronaldinho Gaucho": "./src/assets/ronaldinho.jpeg" },
    { "Luis Suarez": "./src/assets/suarez.jpeg" },
    { "Zinedine Zidane": "./src/assets/zidane.jpeg" },
  ];

  const [cards, setCards] = useState(initialCards);
  const [index, setIndex] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [currentStreak, setCurrentStreak] = useState(0);
  const [answer, setAnswer] = useState("");
  const [eColor, setEColor] = useState("white");
  const [side, setSide] = useState("front");

  const changeIndex = (val) => {
    setSide("front");
    setAnswer("");
    if (val + index < 0) {
      return;
    } else if (val + index > cards.length - 1) {
      return;
    } else {
      setIndex(val + index);
    }
  };

  const handleClick = () => {
    if (side === "front") {
      setSide("back");
    } else {
      setAnswer("");
      setSide("front");
    }
  };

  const shuffle = () => {
    setCurrentStreak(0);
    setMaxStreak(0);
    const shuffledCards = [...cards].sort(() => Math.random() - 0.5);
    setCards(shuffledCards);
    setIndex(0);
    setSide("front");
  };

  const checkAnswer = () => {
    if (answer.toLowerCase() === Object.keys(cards[index])[0].toLowerCase()) {
      setCurrentStreak(currentStreak + 1);
      setMaxStreak(Math.max(currentStreak + 1, maxStreak));
      setEColor("green");
      setTimeout(() => {
        setEColor("white");
      }, 1000);
      setTimeout(() => {
        changeIndex(1);
      }, 1000);
    } else {
      setCurrentStreak(0);
      setEColor("red");
      setTimeout(() => {
        setEColor("white");
      }, 1000);
    }
    handleClick();
  };

  return (
    <div className="App">
      <div className="title">
        <h1>Name that Football Player</h1>
        <h3>
          How good are you with names of football players? Test your football
          knowledge here!
        </h3>
        <h4>Length of cards: {cards.length}</h4>
        <h4>
          Current Streak: {currentStreak}, Longest Streak: {maxStreak}
        </h4>
      </div>

      <div
        className="card"
        style={{
          borderColor: eColor,
          borderWidth: "3px",
          borderStyle: "solid",
        }}
        onClick={handleClick}
      >
        {side === "front" && (
          <div className="card-image">
            <img src={Object.values(cards[index])[0]} alt="player" />
          </div>
        )}
        {side === "back" && (
          <div className="card-content">
            <h2 style={{ color: "black" }}>{Object.keys(cards[index])[0]}</h2>
          </div>
        )}
      </div>
      <div className="answer">
        <h4>Guess the answer here:</h4>
        <input
          type="text"
          value={answer}
          disabled={side === "back"}
          onChange={(e) => setAnswer(e.target.value)}
        />
        <div>
          <button disabled={side === "back"} onClick={checkAnswer}>
            Submit
          </button>
        </div>
      </div>
      <div className="buttons">
        <div className="button">
          <button
            disabled={index === 0}
            onClick={() => {
              changeIndex(-1);
            }}
          >
            <ImArrowLeft />
          </button>
        </div>
        <div className="button">
          <button
            disabled={index === cards.length - 1}
            onClick={() => {
              changeIndex(1);
            }}
          >
            <ImArrowRight />
          </button>
        </div>
        <div className="button">
          <button onClick={shuffle}>Shuffle Cards</button>
        </div>
      </div>
    </div>
  );
};

export default App;
