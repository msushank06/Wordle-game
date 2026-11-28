
const KEY_ROWS = [
  "QWERTYUIOP",
  "ASDFGHJKL",
  "ZXCVBNM",
];

function Keyboard({ onKey, keyStatuses }) {
  return (
    <div className="keyboard">
      {KEY_ROWS.map((row, i) => (
        <div className="key-row" key={i}>
          {i === 2 && (
            <button
              className="key wide"
              onClick={() => onKey("ENTER")}
            >
              ENTER
            </button>
          )}

          {row.split("").map((letter) => (
            <button
              key={letter}
              className={`key ${keyStatuses[letter] || ""}`}
              onClick={() => onKey(letter)}
            >
              {letter}
            </button>
          ))}

          {i === 2 && (
            <button
              className="key wide"
              onClick={() => onKey("BACKSPACE")}
            >
              ⌫
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

export default Keyboard;
