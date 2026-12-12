const dayMs = 86400000;

export function groupSchedules(group) {
  return group.schedules?.length ? group.schedules : [group];
}

export function schedulesOverlap(a, cycleA, b, cycleB) {
  const first = Math.max(+cycleA.start, +cycleB.start);
  const last = Math.min(+cycleA.end, +cycleB.end);
  if (first > last || a.fromMin >= b.untilMin || b.fromMin >= a.untilMin)
    return false;
  for (let day = first; day <= Math.min(first + 6 * dayMs, last); day += dayMs) {
    const weekday = new Date(day).getUTCDay();
    if (a.days.includes(weekday) && b.days.includes(weekday)) return true;
  }
  return false;
}
