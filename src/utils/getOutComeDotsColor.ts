export const getOutComeDotsColor = (outcome) => {
    if (!outcome) {
      return {
        backgroundColor: 'var(--secondary)'
      };
    }
  
    const normalizedOutcome = outcome.trim().toLowerCase();
    return {
      backgroundColor:
        normalizedOutcome === "follow up"
          ? "var(--yellow)"
          : normalizedOutcome === "booked appointment"
          ? "var(--primary)"
          : 'var(--secondary)'
    };
  };
  