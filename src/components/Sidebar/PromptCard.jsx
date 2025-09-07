import { PROMPT_CATEGORIES } from "../../data/constants";

export default function PromptCard({ category, setCategory, prompt, setPrompt, setText }) {
  const randomizePrompt = () => {
    const arr = PROMPT_CATEGORIES[category];
    setPrompt(arr[Math.floor(Math.random() * arr.length)]);
  };

  return (
    <section className="p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-semibold">Prompt</h3>
        <select value={category} onChange={(e)=>setCategory(e.target.value)} className="text-sm bg-transparent border rounded-lg px-2 py-1 border-zinc-200 dark:border-zinc-700">
          {Object.keys(PROMPT_CATEGORIES).map((c)=>(<option key={c} value={c}>{c}</option>))}
        </select>
      </div>
      <p className="text-sm text-zinc-600 dark:text-zinc-300 mb-3">{prompt}</p>
      <div className="flex gap-2">
        <button onClick={randomizePrompt} className="px-2.5 py-1.5 rounded-lg text-sm border border-zinc-200 dark:border-zinc-700">Random</button>
        <button onClick={()=>setText((t)=> (t? t+"\n\n" : "")+"Prompt: "+prompt+"\n\n")} className="px-2.5 py-1.5 rounded-lg text-sm bg-zinc-900 text-white dark:bg-white dark:text-zinc-900">
          Insert
        </button>
      </div>
    </section>
  );
}
