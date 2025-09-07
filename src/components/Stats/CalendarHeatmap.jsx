export default function CalendarHeatmap({log}){
  const weeks = 12, days = 7;
  const cells = []; const d = new Date();
  for(let w=weeks-1; w>=0; w--){
    for(let day=0; day<days; day++){
      const cell = new Date();
      cell.setDate(d.getDate() - (weeks*days - (w*days+day)));
      const k = cell.toISOString().slice(0,10);
      const v = log[k]||0;
      cells.push({date:k, value:v});
    }
  }
  const max = Math.max(1, ...cells.map(c=>c.value));
  const level = (v) => v===0?0: v<max*0.25?1: v<max*0.5?2: v<max*0.75?3:4;

  return (
    <div className="overflow-x-auto">
      <div className="inline-grid grid-rows-7 grid-flow-col gap-1 p-2 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
        {cells.map((c,i)=> (
          <div key={i} title={`${c.date}: ${c.value} words`} className={`w-3 h-3 rounded ${[
            'bg-zinc-200 dark:bg-zinc-800',
            'bg-cyan-200 dark:bg-cyan-900',
            'bg-cyan-300 dark:bg-cyan-800',
            'bg-cyan-400 dark:bg-cyan-700',
            'bg-cyan-500 dark:bg-cyan-600',
          ][level(c.value)]}`} />
        ))}
      </div>
    </div>
  );
}
