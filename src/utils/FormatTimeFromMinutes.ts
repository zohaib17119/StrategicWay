export function formatTimeFromMinutes(minutes) {
  if (minutes == null || isNaN(minutes)) return "N/A";

  const totalSeconds = Math.round(minutes * 60);

  const hours   = Math.floor(totalSeconds / 3600);
  const mins    = Math.floor((totalSeconds % 3600) / 60);
  const secs    = totalSeconds % 60;

  if (hours > 0 && mins > 0 && secs > 0) {
    return `${hours} hour ${mins} minutes ${secs} seconds`;
  } else if (hours > 0 && mins > 0) {
    return `${hours} hour ${mins} minutes`;
  } else if (hours > 0) {
    return `${hours} hour`;
  } else if (mins > 0 && secs > 0) {
    return `${mins} minutes ${secs} seconds`;
  } else if (mins > 0) {
    return `${mins} minutes`;
  } else {
    return `${secs} seconds`;
  }
}
