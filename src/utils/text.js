export const uid = () => Math.random().toString(36).slice(2, 9);
export const todayKey = () => new Date().toISOString().slice(0, 10);
export const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
export const countWords = (s) => (s.trim() ? s.trim().split(/\s+/).length : 0);
export const countChars = (s) => s.length;
export const estimateReadMins = (words) => Math.max(1, Math.round(words / 200));

export function sumLastNDays(log, n){
  let sum = 0; const d = new Date();
  for(let i=0;i<n;i++){
    const k = d.toISOString().slice(0,10);
    sum += log[k]||0; d.setDate(d.getDate()-1);
  }
  return sum;
}

export function computeLongestStreak(log, goal){
  let best = 0; let cur = 0; const d = new Date();
  for(let i=0;i<365;i++){
    const k = d.toISOString().slice(0,10);
    const ok = (log[k]||0) >= goal;
    if(ok){ cur++; best = Math.max(best, cur); } else { cur = 0; }
    d.setDate(d.getDate()-1);
  }
  return best;
}
