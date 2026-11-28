
import Tile from "./Tile";

function Row({ guess, result }) {
  return (
    <div className="row">
      {Array.from({ length: 5 }, (_, i) => (
        <Tile
          key={i}
          letter={guess[i] || ""}
          status={result?.[i] || ""}
        />
      ))}
    </div>
  );
}

export default Row;
