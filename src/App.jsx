import "./App.css";
import { useState } from "react";
import { ImArrowRight, ImArrowLeft } from "react-icons/im";
const App = () => {
  const cards = [
    { "Robert Lewandowski": "./src/assets/Lewandowski.jpeg" },
    { "Lionel Messi": "./src/assets/Messi.jpeg" },
    { "Neymar Jr": "./src/assets/Neymar.jpeg" },
    { "Mohamed Salah": "./src/assets/salah.jpeg" },
    { "Erling Haaland": "./src/assets/haaland.jpeg" },
    { "Didier Drogba": "./src/assets/drogba.jpeg" },
    { "Andres Iniesta": "./src/assets/iniesta.jpeg" },
    { "Kylian Mbappe": "./src/assets/mbappe.jpeg" },
    { "Marcus Rashford": "./src/assets/rashford.jpeg" },
    { "Ronaldinho Gaucho": "./src/assets/ronaldinho.jpeg" },
    { "Luis Suarez": "./src/assets/suarez.jpeg" },
    { "Zinedine Zidane": "./src/assets/zidane.jpeg" },
  ];
  const [index, setIndex] = useState(0);
  const changeIndex = (val) => {
    setSide("front");
    if (val + index < 0) {
      return;
    } else if (val + index > cards.length - 1) {
      return;
    } else {
      setIndex(val + index);
    }
  };
  const [side, setSide] = useState("front");

  const handleClick = () => {
    if (side === "front") {
      setSide("back");
    } else {
      setSide("front");
    }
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
      </div>
      <div className="card" onClick={handleClick}>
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
      <div className="buttons">
        <div className="button">
          <button
            onClick={() => {
              changeIndex(-1);
            }}
          >
            <ImArrowLeft />
          </button>
        </div>
        <div className="button">
          <button
            onClick={() => {
              changeIndex(1);
            }}
          >
            <ImArrowRight />
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
