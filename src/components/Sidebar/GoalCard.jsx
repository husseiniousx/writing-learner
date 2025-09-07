export default function GoalCard({ dailyGoal, setDailyGoal, words, progress, streak }) {
  return (
    <section className="p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm space-y-3">
      <h3 className="font-semibold">Daily Goal</h3>
      <div className="flex items-center gap-2">
        <input type="range" min={100} max={2000} step={50} value={dailyGoal} onChange={(e)=>setDailyGoal(+e.target.value)} className="w-full"/>
        <span className="text-sm tabular-nums w-14 text-right">{dailyGoal}</span>
      </div>
      <div>
        <div className="h-2 rounded-full bg-zinc-200 dark:bg-zinc-800">
          <div className="h-2 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500" style={{width: `${progress}%`}}/>
        </div>
        <p className="text-xs mt-1 text-zinc-500">{words}/{dailyGoal} words today</p>
      </div>
      <p className="text-xs text-zinc-500">Streak: <span className="font-semibold text-zinc-800 dark:text-zinc-200">{streak}</span> day(s)</p>
    </section>
  );
}
