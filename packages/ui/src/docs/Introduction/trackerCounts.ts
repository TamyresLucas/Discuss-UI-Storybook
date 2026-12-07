// Counts for the Component Status page, worked out from the tracker's rows so nobody keeps them by hand
// (hand-kept counts made every component PR conflict over the same line).
const STAGES = ['Planned', 'In Progress', 'Review', 'Stable', 'Deprecated'] as const;

export function trackerCounts(markdown: string) {
  const byStage: Record<string, number> = Object.fromEntries(STAGES.map((s) => [s, 0]));
  const bySection: { section: string; total: number; planned: number }[] = [];
  for (const line of markdown.split('\n')) {
    const heading = line.match(/^## (.+)$/);
    if (heading) {
      if (/^Updating this file/.test(heading[1])) break;
      bySection.push({ section: heading[1], total: 0, planned: 0 });
      continue;
    }
    const row = line.match(/^\|\s*\d+\s*\|.*\|\s*([A-Za-z ]+?)\s*\|\s*$/);
    if (!row || !(row[1] in byStage)) continue;
    byStage[row[1]] += 1;
    const current = bySection[bySection.length - 1];
    if (current) {
      current.total += 1;
      if (row[1] === 'Planned') current.planned += 1;
    }
  }
  const total = Object.values(byStage).reduce((a, b) => a + b, 0);
  return { total, byStage, bySection: bySection.filter((s) => s.total > 0) };
}

export function trackerSummary(markdown: string) {
  const { total, byStage } = trackerCounts(markdown);
  return `**${total} tracked rows:** ${STAGES.map((s) => `${byStage[s]} ${s}`).join(' · ')}. Components listed under *Also added* are Stable and not counted as rows.`;
}
