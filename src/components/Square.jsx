export default function Square({ value, onSquareClick, isWinningSquare }) {
  const baseClasses = "h-16 w-16 sm:h-20 sm:w-20 rounded-xl sm:rounded-2xl flex items-center justify-center text-4xl sm:text-5xl font-bold transition-all duration-300 ease-in-out shadow-lg focus:outline-none focus:ring-4 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-slate-900";

  const stateClasses = value !== null
    ? "bg-slate-800/80 border border-slate-700 hover:bg-slate-800"
    : "bg-slate-800/50 border border-slate-700/50 hover:bg-slate-700 hover:scale-[1.02] active:scale-95 hover:shadow-cyan-500/10 cursor-pointer";

  const winningClasses = isWinningSquare ? "ring-2 ring-emerald-400 shadow-[0_0_20px_rgba(52,211,153,0.4)] z-20" : "";

  return (
    <button
      className={`${baseClasses} ${stateClasses} ${winningClasses}`}
      onClick={onSquareClick}
      disabled={value !== null}
    >
      <span className={`transition-all duration-300 transform ${value !== null ? 'scale-100 opacity-100' : 'scale-50 opacity-0'} ${value === 1 ? 'text-cyan-400 drop-shadow-[0_0_12px_rgba(34,211,238,0.8)]' : 'text-fuchsia-400 drop-shadow-[0_0_12px_rgba(232,121,249,0.8)]'}`}>
        {value === 1 ? 'X' : value === 0 ? 'O' : null}
      </span>
    </button>
  );
}
