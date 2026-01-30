import { Chessboard } from "react-chessboard";
import { Chess } from "chess.js";
import { useState } from "react";

export default function Board() {
  const [game, setGame] = useState(() => new Chess());

  function handlePieceDrop({ sourceSquare, targetSquare }: any) {
    const newGame = new Chess(game.fen());
    const move = newGame.move({
      from: sourceSquare,
      to: targetSquare,
      promotion: "q",
    });

    if (!move) return false;

    setGame(newGame);
    return true;
  }

  return (
    <div style={{ width: 500 }}>
      <Chessboard
        options={{
          position: game.fen(),
          onPieceDrop: handlePieceDrop,
        }}
      />
    </div>
  );
}
