export function mergeWorkSpaceParticipants(arr) {
  const map = new Map();

  arr.forEach(item => {
    if (map.has(item._id)) {
      // agar same ID already exist karti hai, to participantType merge karo
      const existing = map.get(item._id);
      const types = new Set([...existing.participantType.split(', '), item.participantType]);
      map.set(item._id, {
        ...existing,
        participantType: Array.from(types).join(', ')
      });
    } else {
      map.set(item._id, { ...item });
    }
  });

  return Array.from(map.values());
}

export function formatSmartDate(timestamp) {
  const date = new Date(timestamp);
  const now = new Date();

  const isToday = date.toDateString() === now.toDateString();

  const yesterday = new Date();
  yesterday.setDate(now.getDate() - 1);
  const isYesterday = date.toDateString() === yesterday.toDateString();
  if (timestamp == null || timestamp == undefined) return ''
  if (isToday) {
    // Format time as hh:mm AM/PM
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const ampm = hours >= 12 ? "PM" : "AM";
    const formattedHours = hours % 12 || 12;
    const formattedMinutes = minutes.toString().padStart(2, "0");
    return `${formattedHours}:${formattedMinutes} ${ampm}`;
  }

  if (isYesterday) {
    return "Yesterday";
  }

  // Format date as "1 Oct" or "20 Oct"
  const day = date.getDate();
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const month = monthNames[date.getMonth()];

  return `${day} ${month}`;
}
