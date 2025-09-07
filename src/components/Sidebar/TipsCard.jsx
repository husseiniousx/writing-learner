import { WRITING_TIPS } from "../../data/constants";

export default function TipsCard() {
  return (
    <section className="p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm">
      <h3 className="font-semibold mb-2">Quick Tips</h3>
      <ul className="list-disc pl-5 space-y-1 text-sm text-zinc-600 dark:text-zinc-300">
        {WRITING_TIPS.map((t,i)=>(<li key={i}>{t}</li>))}
      </ul>
    </section>
  );
}
