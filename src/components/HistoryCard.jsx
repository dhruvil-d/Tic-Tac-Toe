export default function HistoryCard({ history }) {
  if (!history || history.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-8 sm:right-8 z-50 flex flex-col items-end pointer-events-none">
      <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 p-4 rounded-2xl shadow-[0_0_30px_rgba(0,0,0,0.5)] w-64 sm:w-80 pointer-events-auto transition-all duration-500">
        <h3 className="text-sm sm:text-base font-bold text-slate-300 uppercase tracking-widest mb-3 border-b border-slate-700/50 pb-2">
          Past Matches
        </h3>
        <div className="flex flex-col gap-3">
          {history.map((game) => (
            <div key={game.id} className="flex flex-col text-xs sm:text-sm bg-slate-800/40 p-2 rounded-xl border border-slate-700/30">
              <div className="flex justify-between items-center mb-1">
                <span className="text-slate-400 font-semibold text-[10px] uppercase tracking-wider">Game #{game.id}</span>
                <span className={`font-bold px-2 py-0.5 rounded text-[10px] uppercase tracking-wider ${game.winner === 'X' ? 'bg-cyan-500/20 text-cyan-400' : game.winner === 'O' ? 'bg-fuchsia-500/20 text-fuchsia-400' : 'bg-amber-500/20 text-amber-400'}`}>
                  {game.winner === 'Draw' ? 'Draw' : `${game.winner} Won`}
                </span>
              </div>
              <div className="flex justify-between items-center px-1">
                <span className={`font-medium ${game.winner === 'X' ? 'text-cyan-300' : 'text-slate-400'}`}>{game.players.X.name} (Score: {game.players.X.score})</span>
                <span className="text-slate-600 font-bold text-[10px] mx-1">VS</span>
                <span className={`font-medium ${game.winner === 'O' ? 'text-fuchsia-300' : 'text-slate-400'}`}>{game.players.O.name} (Score: {game.players.O.score})</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
