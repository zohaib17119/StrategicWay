function getCurrentYearWeeks() {
    const now = new Date();
    const year = now.getFullYear();
    const firstDayOfYear = new Date(year, 0, 1); // January 1st of the current year
    const daysOffset = firstDayOfYear.getDay(); // Day of the week on January 1st (0 = Sunday, 1 = Monday, ..., 6 = Saturday)
    const firstWeekStart = new Date(year, 0, 1 + (7 - daysOffset)); // Start of the first week
    
    const weeks = {};
    let currentWeekStart = firstWeekStart;
    let weekNumber = 1;

    while (currentWeekStart.getFullYear() === year) {
        const month = currentWeekStart.toLocaleString('default', { month: 'long' });
        weeks[weekNumber] = month;
        
        // Move to the next week
        currentWeekStart = new Date(currentWeekStart.getFullYear(), currentWeekStart.getMonth(), currentWeekStart.getDate() + 7);
        weekNumber++;
    }

    return weeks;
}
export const weekNumberToMonth = (weekNumber) => {
    // Week numbers and their corresponding months
    const months = getCurrentYearWeeks();
    // Checking if the week number is valid

    // Returning the corresponding month
    return months[weekNumber];
}