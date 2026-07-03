export const miliSecondToDateFormatUTC = (milliseconds) => {
    let date = new Date(milliseconds);
    let month = (date.getUTCMonth() + 1).toString().padStart(2, '0'); // Month is 0-indexed
    let day = date.getUTCDate().toString().padStart(2, '0');
    let year = date.getUTCFullYear();
    return `${month}/${day}/${year}`;
}

