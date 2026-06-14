import Square from './Square';

export default function Board({ grid, onPlay, winningLine }) {
  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-4 p-2 relative">
      {grid.map((row, r) =>
        row.map((cell, c) => (
          <Square
            key={`${r}-${c}`}
            value={cell}
            onSquareClick={() => onPlay(r, c)}
            isWinningSquare={winningLine?.some(([winR, winC]) => winR === r && winC === c)}
          />
        ))
      )}
    </div>
  );
} 
