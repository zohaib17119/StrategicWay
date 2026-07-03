export const validateOutcome = (outcome) => {
    if (!outcome) return "Outcome N/A";
  
    const normalizedOutcome = outcome.trim().toLowerCase();
    if (normalizedOutcome === 'follow up' || normalizedOutcome === 'booked appointment') {
      return outcome;
    }
    
    return "Outcome is not valid";
  };