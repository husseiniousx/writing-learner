export default function Topbar({ dark, setDark, onNewDraft }) {
  return (
    <header className="sticky top-0 z-20 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-zinc-900/60 bg-white/95 dark:bg-zinc-900/95 border-b border-zinc-200 dark:border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-500" />
          <h1 className="text-lg font-semibold tracking-tight">Writing Learner</h1>
          <span className="hidden sm:inline text-xs text-zinc-500 dark:text-zinc-400 border px-2 py-0.5 rounded-full">
            React + Tailwind v3
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setDark((v) => !v)} className="px-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-sm">
            {dark ? "Light" : "Dark"} mode
          </button>
          <button onClick={onNewDraft} className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm shadow">
            New Draft
          </button>
        </div>
      </div>
    </header>
  );
}
