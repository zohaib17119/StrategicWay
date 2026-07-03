export const formatDateTime = (endTime) => {
    if (!endTime) return "Date time N/A";
    const date = new Date(endTime);
    const isValidDate = !isNaN(date.getTime());
    
    const formattedDate = isValidDate ? date.toLocaleDateString() : 'invalid date';
    const formattedTime = isValidDate ? date.toLocaleTimeString() : 'invalid time';
    
    return `${formattedDate} (${formattedTime})`;
  };