import { useState, useEffect } from 'react';
import Board from './Board';
import GameInfo from './GameInfo';
import HistoryCard from './HistoryCard';
import { calculateWinner } from '../utils/calculateWinner';

const PlayerProfile = ({ player, isWinner, isCurrentTurn, side, score }) => {
  if (!player) return null;
  const highlightClasses = isWinner
    ? 'ring-4 ring-emerald-500 shadow-[0_0_30px_rgba(16,185,129,0.6)] scale-110'
    : isCurrentTurn
      ? `ring-4 ${side === 'X' ? 'ring-cyan-500 shadow-[0_0_20px_rgba(34,211,238,0.5)]' : 'ring-fuchsia-500 shadow-[0_0_20px_rgba(232,121,249,0.5)]'} scale-105`
      : 'ring-2 ring-slate-700 opacity-60 grayscale-[50%] scale-95';

  return (
    <div className={`fixed top-4 sm:top-8 ${side === 'X' ? 'left-4 sm:left-12' : 'right-4 sm:right-12'} flex flex-col items-center transition-all duration-500 z-50`}>
      <div className="relative">
        <img
          src={player.picture.large}
          alt={player.name.first}
          className={`w-16 h-16 sm:w-24 sm:h-24 rounded-full object-cover transition-all duration-500 ${highlightClasses}`}
        />
        <div className={`absolute -bottom-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center font-bold text-white shadow-lg border-2 border-slate-900 ${side === 'X' ? 'bg-cyan-500' : 'bg-fuchsia-500'}`}>
          {score}
        </div>
      </div>
      <div className={`mt-3 font-bold text-sm sm:text-lg tracking-wide ${isWinner ? 'text-emerald-400 drop-shadow-md' : 'text-slate-200'}`}>
        {player.name.first} {player.name.last}
      </div>
      <div className={`text-xs sm:text-sm font-black tracking-widest mt-1 ${side === 'X' ? 'text-cyan-400' : 'text-fuchsia-400'}`}>
        PLAYER {side}
      </div>
    </div>
  );
};

export default function Game() {
  const [grid, setGrid] = useState(() => Array(4).fill(null).map(() => Array(4).fill(null)));
  const [xIsNext, setXIsNext] = useState(true);
  
  const [players, setPlayers] = useState({ X: null, O: null });
  const [scores, setScores] = useState({ X: 0, O: 0 });
  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem('ticTacToeHistory');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!players.X || !players.O) {
      setIsLoading(true);
      const mock = localStorage.getItem('MOCK_PLAYERS');
      if (mock) {
        const data = JSON.parse(mock);
        setPlayers({ X: data.results[0], O: data.results[1] });
        setIsLoading(false);
      } else {
        fetch('https://randomuser.me/api/?results=2')
          .then(res => res.json())
          .then(data => {
            setPlayers({ X: data.results[0], O: data.results[1] });
            setIsLoading(false);
          });
      }
    }
  }, [players.X, players.O]);

  useEffect(() => {
    localStorage.setItem('ticTacToeHistory', JSON.stringify(history));
  }, [history]);

  function saveToHistory(winner) {
    setHistory(prev => {
      const scoreX = winner === 'X' ? scores.X + 1 : scores.X;
      const scoreO = winner === 'O' ? scores.O + 1 : scores.O;
      const newGame = {
        id: prev.length > 0 ? prev[0].id + 1 : 1,
        players: {
          X: { name: players.X.name.first, score: scoreX },
          O: { name: players.O.name.first, score: scoreO }
        },
        winner: winner
      };
      return [newGame, ...prev].slice(0, 3);
    });
  }

  function handlePlay(r, c) {
    if (calculateWinner(grid) || grid[r][c] !== null) {
      return;
    }
    const nextGrid = grid.map(row => row.slice());
    nextGrid[r][c] = xIsNext ? 1 : 0;
    setGrid(nextGrid);
    
    const nextWinResult = calculateWinner(nextGrid);
    const isNextDraw = nextWinResult === null && nextGrid.every(row => row.every(cell => cell !== null));

    if (nextWinResult && nextWinResult.winner !== null) {
      const winnerSide = nextWinResult.winner === 1 ? 'X' : 'O';
      setScores(prev => ({ ...prev, [winnerSide]: prev[winnerSide] + 1 }));
      saveToHistory(winnerSide);
    } else if (isNextDraw) {
      saveToHistory('Draw');
    }
    
    setXIsNext(!xIsNext);
  }

  function handleReset() {
    setGrid(Array(4).fill(null).map(() => Array(4).fill(null)));
    setXIsNext(true);
    setPlayers({ X: null, O: null });
    setScores({ X: 0, O: 0 });
  }

  const winResult = calculateWinner(grid);
  const winner = winResult?.winner;
  const winningLine = winResult?.line;

  const isDraw = winResult === null && grid.every(row => row.every(cell => cell !== null));
  const hasMoves = grid.some(row => row.some(cell => cell !== null));

  let status;
  if (winner !== undefined && winner !== null) {
    status = `Winner: ${winner === 1 ? (players.X ? players.X.name.first : 'X') : (players.O ? players.O.name.first : 'O')}`;
  } else if (isDraw) {
    status = 'Draw!';
  } else {
    status = `Turn: ${xIsNext ? (players.X ? players.X.name.first : 'X') : (players.O ? players.O.name.first : 'O')}`;
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-950 text-slate-200 font-sans">
        <div className="animate-pulse flex flex-col items-center">
          <div className="w-16 h-16 border-4 border-cyan-500 border-t-fuchsia-500 rounded-full animate-spin mb-4"></div>
          <div className="text-xl font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-400">FINDING PLAYERS...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-950 p-4 font-sans relative overflow-hidden w-full h-full">
      <HistoryCard history={history} />
      {/* Background Decorative Elements */}
      <div className="absolute top-[10%] left-[-10%] w-[50%] h-[50%] bg-cyan-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-10%] w-[50%] h-[50%] bg-fuchsia-600/10 rounded-full blur-[120px] pointer-events-none" />

      <PlayerProfile
        player={players.X}
        isWinner={winner === 1}
        isCurrentTurn={xIsNext && winResult === null && !isDraw}
        side="X"
        score={scores.X}
      />
      <PlayerProfile
        player={players.O}
        isWinner={winner === 0}
        isCurrentTurn={!xIsNext && winResult === null && !isDraw}
        side="O"
        score={scores.O}
      />

      {/* Unified Main Card */}
      <div className="z-10 flex flex-col items-center w-full max-w-lg bg-slate-900/40 backdrop-blur-2xl p-8 sm:p-12 rounded-[2.5rem] shadow-[0_0_60px_rgba(0,0,0,0.5)] border border-slate-700/50">
        <h1 className="text-4xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-400 mb-6 tracking-tight drop-shadow-sm select-none">
          TIC TAC TOE
        </h1>

        <GameInfo status={status} onReset={handleReset} hasMoves={hasMoves} />

        <div className="w-full mt-4 flex justify-center">
          <Board grid={grid} onPlay={handlePlay} winningLine={winningLine} />
        </div>
      </div>
    </div>
  );
}
