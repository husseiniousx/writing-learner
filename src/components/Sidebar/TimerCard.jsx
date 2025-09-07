export default function TimerCard({ minutes, setMinutes, secondsLeft, setSecondsLeft, running, setRunning }) {
  return (
    <section className="p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm space-y-3">
      <h3 className="font-semibold">Focus Timer</h3>
      <div className="flex items-center gap-2">
        <input
          type="number" min={5} max={90} value={minutes}
          onChange={(e)=>setMinutes(Math.max(5, Math.min(90, parseInt(e.target.value || "0", 10))))}
          className="w-20 px-2 py-1 rounded-lg border bg-transparent border-zinc-200 dark:border-zinc-700"
        />
        <span className="text-sm">minutes</span>
      </div>
      <div className="text-3xl font-mono tabular-nums">
        {String(Math.floor(secondsLeft/60)).padStart(2,'0')}:{String(secondsLeft%60).padStart(2,'0')}
      </div>
      <div className="flex gap-2">
        <button
          onClick={()=>setRunning(true)}
          disabled={running}
          className={`px-3 py-1.5 rounded-lg text-white ${running ? "bg-indigo-600/50 cursor-not-allowed" : "bg-indigo-600"}`}
        >
          Start
        </button>
        <button
          onClick={()=>setRunning(false)}
          disabled={!running}
          className={`px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 ${!running ? "opacity-50 cursor-not-allowed" : ""}`}
        >
          Pause
        </button>
        <button
          onClick={()=>{ setRunning(false); setSecondsLeft(minutes*60); }}
          className="px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700"
        >
          Reset
        </button>
      </div>
    </section>
  );
}
