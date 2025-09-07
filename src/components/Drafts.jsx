export default function Drafts({ drafts, onOpen, onExport, onDelete, onNew }) {
  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Your Drafts</h2>
        <button onClick={onNew} className="px-3 py-1.5 rounded-xl bg-indigo-600 text-white">New</button>
      </div>
      {drafts.length === 0 ? (
        <p className="text-sm text-zinc-500">No drafts yet. Create one!</p>
      ) : (
        <ul className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3">
          {drafts.map((d)=> (
            <li key={d.id} className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-3 bg-white dark:bg-zinc-900">
              <button onClick={()=>onOpen(d.id)} className="text-left w-full">
                <h3 className="font-semibold line-clamp-1">{d.title || "Untitled"}</h3>
                <p className="text-sm line-clamp-3 text-zinc-600 dark:text-zinc-300 mt-1">{d.text || "(empty)"}</p>
                <p className="text-xs text-zinc-500 mt-2">Updated {new Date(d.updatedAt).toLocaleString()}</p>
              </button>
              <div className="mt-2 flex items-center gap-2">
                <button onClick={()=>onExport(d)} className="px-2 py-1 rounded-lg border text-sm border-zinc-200 dark:border-zinc-700">Export</button>
                <button onClick={()=>onDelete(d.id)} className="px-2 py-1 rounded-lg border text-sm border-red-500 text-red-600 dark:border-red-600">Delete</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
