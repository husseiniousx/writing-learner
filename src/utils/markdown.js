export function renderMarkdown(md) {
  const esc = (s) =>
    s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
  const lines = esc(md).split(/\n/).map((line) => {
    if (/^######\s/.test(line)) return `<h6 class="text-sm font-semibold">${line.replace(/^######\s/, "")}</h6>`;
    if (/^#####\s/.test(line)) return `<h5 class="text-base font-semibold">${line.replace(/^#####\s/, "")}</h5>`;
    if (/^####\s/.test(line)) return `<h4 class="text-lg font-semibold">${line.replace(/^####\s/, "")}</h4>`;
    if (/^###\s/.test(line)) return `<h3 class="text-xl font-semibold">${line.replace(/^###\s/, "")}</h3>`;
    if (/^##\s/.test(line)) return `<h2 class="text-2xl font-semibold">${line.replace(/^##\s/, "")}</h2>`;
    if (/^#\s/.test(line)) return `<h1 class="text-3xl font-bold">${line.replace(/^#\s/, "")}</h1>`;
    return `<p class="leading-relaxed">${line}</p>`;
  });
  const html = lines.join("\n")
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`(.+?)`/g, '<code class="px-1 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800">$1</code>');
  return { __html: html };
}
