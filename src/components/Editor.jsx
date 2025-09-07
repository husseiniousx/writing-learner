import { estimateReadMins } from "../utils/text";
import { renderMarkdown } from "../utils/markdown";

export default function Editor({
  title, setTitle, text, setText,
  words, chars, showPreview, setShowPreview,
  currentId, onExport, onNewDraft
}) {
  return (
    <section className="space-y-4">
      <div className="flex items-center gap-2">
        <input value={title} onChange={(e)=>setTitle(e.target.value)} className="w-full text-xl font-semibold bg-transparent border rounded-xl px-3 py-2 border-zinc-200 dark:border-zinc-800" />
        {currentId ? (
          <button onClick={onExport} className="px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700">Export .md</button>
        ) : (
          <button onClick={onNewDraft} className="px-3 py-2 rounded-xl bg-indigo-600 text-white">Save Draft</button>
        )}
      </div>

      <div className="flex items-center justify-between text-sm">
        <div className="text-zinc-500">
          Words: <span className="text-zinc-900 dark:text-zinc-100 font-medium">{words}</span> ·
          Chars: <span className="font-medium">{chars}</span> · ~{estimateReadMins(words)} min read
        </div>
        <label className="flex items-center gap-2 select-none">
          <input type="checkbox" checked={showPreview} onChange={(e)=>setShowPreview(e.target.checked)} />
          Preview
        </label>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <textarea
          value={text}
          onChange={(e)=>setText(e.target.value)}
          placeholder="Start writing… Use # headings, **bold**, *italic*, and `inline code`."
          className={`min-h-[420px] rounded-2xl border bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 p-4 leading-relaxed focus:outline-none focus:ring-2 focus:ring-indigo-500/40 ${showPreview?"xl:col-span-1":"xl:col-span-2"}`}
        />
        {showPreview && (
          <div className="min-h-[420px] rounded-2xl border bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 p-4 prose prose-zinc max-w-none dark:prose-invert">
            <div dangerouslySetInnerHTML={renderMarkdown(text)} />
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {!currentId && <button onClick={onNewDraft} className="px-3 py-2 rounded-xl bg-zinc-900 text-white dark:bg-white dark:text-zinc-900">Create Draft</button>}
        {currentId && <span className="text-xs text-zinc-500">Autosaved</span>}
      </div>
    </section>
  );
}
