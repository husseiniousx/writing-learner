import React, { useEffect, useMemo, useRef, useState } from "react";
import Topbar from "./components/Topbar";
import PromptCard from "./components/Sidebar/PromptCard";
import GoalCard from "./components/Sidebar/GoalCard";
import TimerCard from "./components/Sidebar/TimerCard";
import TipsCard from "./components/Sidebar/TipsCard";
import Editor from "./components/Editor";
import Drafts from "./components/Drafts";
import CalendarHeatmap from "./components/Stats/CalendarHeatmap";
import StatCard from "./components/Stats/StatCard";

import { useLocalStorage } from "./hooks/useLocalStorage";
import {
  uid, todayKey,
  countWords, countChars,
  sumLastNDays, computeLongestStreak
} from "./utils/text";
import { PROMPT_CATEGORIES } from "./data/constants";

export default function App() {
  const [dark, setDark] = useLocalStorage("wl:dark", true);
  const [tab, setTab] = useLocalStorage("wl:tab", "Write");

  // Drafts
  const [drafts, setDrafts] = useLocalStorage("wl:drafts", []);
  const [currentId, setCurrentId] = useLocalStorage("wl:currentId", null);
  const currentDraft = drafts.find((d) => d.id === currentId) || null;

  // Editor
  const [title, setTitle] = useState(currentDraft?.title || "Untitled draft");
  const [text, setText] = useState(currentDraft?.text || "");
  const [showPreview, setShowPreview] = useState(false);

  // Goal & log
  const [dailyGoal, setDailyGoal] = useLocalStorage("wl:goal", 300);
  const [log, setLog] = useLocalStorage("wl:log", {}); // { YYYY-MM-DD: words }

  // Timer
  const [minutes, setMinutes] = useLocalStorage("wl:timer:min", 25);
  const [secondsLeft, setSecondsLeft] = useState(minutes * 60);
  const [running, setRunning] = useState(false);
  const tickRef = useRef(null);

  // Prompt
  const [category, setCategory] = useLocalStorage("wl:cat", "Creative");
  const [prompt, setPrompt] = useLocalStorage("wl:prompt", PROMPT_CATEGORIES["Creative"][0]);

  // Sync draft into editor
useEffect(() => {
  if (currentDraft) { setTitle(currentDraft.title); setText(currentDraft.text); }
  else { setTitle("Untitled draft"); setText(""); }
}, [currentId, currentDraft]);

  // Autosave editor -> drafts
  useEffect(() => {
  const id = setTimeout(() => {
    if (!currentId) return;
    setDrafts((prev) =>
      prev.map((d) => (d.id === currentId ? { ...d, title, text, updatedAt: Date.now() } : d))
    );
  }, 400);
  return () => clearTimeout(id);
}, [title, text, currentId, setDrafts]);

  // Timer effect
  useEffect(() => {
    if (!running) { clearInterval(tickRef.current); return; }
    tickRef.current = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) { clearInterval(tickRef.current); setRunning(false); return 0; }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(tickRef.current);
  }, [running]);

  useEffect(() => { setSecondsLeft(minutes * 60); }, [minutes]);

  // Derived
  const words = useMemo(() => countWords(text), [text]);
  const chars = useMemo(() => countChars(text), [text]);
  const progress = useMemo(() => Math.max(0, Math.min(100, (words / dailyGoal) * 100)), [words, dailyGoal]);

  // Log words for today
  const lastLoggedWords = useRef(0);
  useEffect(() => {
  const key = todayKey();
  if (words !== lastLoggedWords.current) {
    setLog((prev) => ({ ...prev, [key]: Math.max(prev[key] || 0, words) }));
    lastLoggedWords.current = words;
  }
}, [words, setLog]);


  const streak = useMemo(() => computeLongestStreak(log, dailyGoal), [log, dailyGoal]);

  // Draft ops
  const newDraft = () => {
    const id = uid();
    const d = { id, title: "Untitled draft", text: "", createdAt: Date.now(), updatedAt: Date.now() };
    setDrafts((prev) => [d, ...prev]);
    setCurrentId(id);
    setTab("Write");
  };

  const deleteDraft = (id) => {
    if (!confirm("Delete this draft?")) return;
    setDrafts((prev) => prev.filter((d) => d.id !== id));
    if (currentId === id) setCurrentId(null);
  };

  const exportMarkdown = (d) => {
    const blob = new Blob([`# ${d.title}\n\n${d.text}`], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${(d.title || "draft").replace(/[^a-z0-9\- ]/gi, "_")}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className={"min-h-screen " + (dark ? "dark" : "")}>
      <div className="bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100 min-h-screen transition-colors">
        <Topbar dark={dark} setDark={setDark} onNewDraft={newDraft} />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-4 p-4 sm:p-6">
          {/* Sidebar */}
          <aside className="lg:sticky lg:top-20 self-start space-y-4">
            {/* Tabs */}
            <nav className="grid grid-cols-3 gap-2">
              {["Write","Drafts","Stats"].map((t) => (
                <button key={t} onClick={() => setTab(t)} className={`px-3 py-2 rounded-xl text-sm border ${tab===t?"bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 border-transparent":"border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900"}`}>
                  {t}
                </button>
              ))}
            </nav>

            <PromptCard
              category={category} setCategory={setCategory}
              prompt={prompt} setPrompt={setPrompt}
              setText={setText}
            />

            <GoalCard
              dailyGoal={dailyGoal} setDailyGoal={setDailyGoal}
              words={words} progress={progress} streak={streak}
            />

            <TimerCard
              minutes={minutes} setMinutes={setMinutes}
              secondsLeft={secondsLeft} setSecondsLeft={setSecondsLeft}
              running={running} setRunning={setRunning}
            />

            <TipsCard />
          </aside>

          {/* Main */}
          <main className="space-y-4">
            {tab === "Write" && (
              <Editor
                title={title} setTitle={setTitle}
                text={text} setText={setText}
                words={words} chars={chars}
                showPreview={showPreview} setShowPreview={setShowPreview}
                currentId={currentId}
                onExport={()=>exportMarkdown({id:currentId,title,text})}
                onNewDraft={newDraft}
              />
            )}

            {tab === "Drafts" && (
              <Drafts
                drafts={drafts}
                onOpen={(id)=>{ setCurrentId(id); setTab("Write"); }}
                onExport={exportMarkdown}
                onDelete={deleteDraft}
                onNew={newDraft}
              />
            )}

            {tab === "Stats" && (
              <section className="space-y-4">
                <h2 className="text-lg font-semibold">Progress</h2>
                <CalendarHeatmap log={log} />
                <div className="grid sm:grid-cols-3 gap-3">
                  <StatCard label="Today" value={`${words} words`} note={todayKey()} />
                  <StatCard label="Longest Streak" value={`${computeLongestStreak(log, dailyGoal)} days`} />
                  <StatCard label="Total Words (last 30d)" value={sumLastNDays(log,30).toLocaleString()} />
                </div>
              </section>
            )}
          </main>
        </div>

        <footer className="py-6 text-center text-xs text-zinc-500">
          Built with ❤️ using React & Tailwind v3. All data stays in your browser (localStorage).
        </footer>
      </div>
    </div>
  );
}
