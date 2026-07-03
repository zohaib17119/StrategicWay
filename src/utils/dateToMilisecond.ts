export const dateToMilliseconds = (dateString) => {
    // Date string should be in the format "YYYY-MM-DD"
    let date = new Date(dateString + "T00:00:00Z");
    return date.getTime();
}
