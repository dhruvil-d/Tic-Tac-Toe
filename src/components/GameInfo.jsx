export default function GameInfo({ status, onReset, hasMoves }) {
  const isWinner = status.includes('Winner');
  const isDraw = status.includes('Draw');

  return (
    <div className="flex flex-col items-center w-full gap-4">
      <div className={`w-full text-center px-6 py-3 rounded-xl backdrop-blur-sm transition-all duration-500 border ${isWinner ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.3)]' : isDraw ? 'bg-amber-500/20 text-amber-300 border-amber-500/30' : 'bg-slate-800/80 text-slate-200 border-slate-700/50'}`}>
        <h2 className={`text-xl sm:text-2xl font-bold tracking-wide uppercase drop-shadow-md`}>
          {status}
        </h2>
      </div>

      <button
        onClick={onReset}
        disabled={!hasMoves && !isWinner && !isDraw}
        className={`mt-2 px-8 py-3 rounded-full font-bold uppercase tracking-widest text-sm transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-slate-500/50 ${hasMoves || isWinner || isDraw ? 'bg-gradient-to-r from-slate-700 to-slate-800 text-white border border-slate-600 hover:from-slate-600 hover:to-slate-700 active:scale-95 shadow-xl hover:shadow-slate-600/50' : 'bg-slate-900/50 text-slate-600 border-slate-800 cursor-not-allowed opacity-50'}`}
      >
        Restart Game
      </button>
    </div>
  );
}
