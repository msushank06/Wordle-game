
import Row from "./Row";

function GameBoard({ guesses, currentGuess }) {
  return (
    <div className="board">
      {Array.from({ length: 6 }, (_, i) => {
        if (i < guesses.length) {
          return (
            <Row
              key={i}
              guess={guesses[i].word}
              result={guesses[i].result}
            />
          );
        }

        if (i === guesses.length) {
          return (
            <Row
              key={i}
              guess={currentGuess}
            />
          );
        }

        return <Row key={i} guess="" />;
      })}
    </div>
  );
}

export default GameBoard;
