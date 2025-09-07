export default function StatCard({label, value, note}){
  return (
    <div className="p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
      <p className="text-sm text-zinc-500">{label}</p>
      <p className="text-2xl font-semibold mt-1">{value}</p>
      {note && <p className="text-xs text-zinc-500 mt-1">{note}</p>}
    </div>
  );
}
