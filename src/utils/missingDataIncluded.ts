export const addMissingTimeframes = (data: any, startDateStr: any, endDateStr: any, status: any): any => {
    // Parse the start and end dates from the provided strings
    const startDate: any = new Date(startDateStr);
    const endDate: any = new Date(new Date(endDateStr).getTime() + 86400000);

    // Create a deep copy of the data to avoid modifying the original object
    let dataCopy: any = JSON.parse(JSON.stringify(data));

    // Extract existing dates/weeks from data
    let existingTimeframes: any = new Set();
    let skus: any = new Set();
    let productNames: any = {};
    dataCopy.forEach((entry: any) => {
        let timeframe = status === 'day' ? entry.month : getWeekNumber(new Date(entry.month));
        existingTimeframes.add(timeframe);
        skus.add(entry.sku);
        productNames[entry.sku] = entry.name;
    });

    // Determine the missing dates/weeks
    let currentDate: any = startDate;
    let missingTimeframes: any = [];

    if (status === 'day') {
        while (currentDate <= endDate) {
            let dateStr = currentDate.toISOString().split('T')[0];
            missingTimeframes.push(dateStr);
            currentDate.setDate(currentDate.getDate() + 1);
        }
    } else if (status === 'week') {
        while (currentDate <= endDate) {
            let weekNumber = getWeekNumber(currentDate);
            missingTimeframes.push(weekNumber);
            currentDate.setDate(currentDate.getDate() + 7);
        }
    }

    // Add missing dates/weeks for each SKU
    missingTimeframes.forEach(timeframe => {
        skus.forEach(sku => {
            let dateStr = status === 'day' ? timeframe : timeframe.toString();
            if (!dataCopy.find((entry: any) => entry.month === dateStr && entry.sku === sku)) {
                dataCopy.push({
                    count: 0,
                    month: dateStr,
                    sku: sku,
                    name: productNames[sku] || ''
                });
            }
        });
    });

    // Sort the data by month/date for better readability
    //@ts-ignore
    dataCopy.sort((a: any, b: any): any => (new Date(a.month) - new Date(b.month)));

    return dataCopy;
}
export const addMissingDays = (data: any, startDateStr: any, endDateStr: any): any => {
    // Parse the start and end dates from the provided strings
    const startDate = new Date(startDateStr).toISOString();
    const endDate = new Date(new Date(endDateStr).getTime() + 86399999)// Add 86400000 milliseconds to include the entire end date
    
    // Create a deep copy of the data to avoid modifying the original object
    let dataCopy: any = JSON.parse(JSON.stringify(data));

    // Extract existing dates from data
    let existingDates: any = new Set();
    dataCopy.forEach((entry: any) => {
        let dateStr = entry.day;
        existingDates.add(dateStr);
    });

    // Determine the missing dates
    let currentDate: any = new Date(startDate);
    let missingDates: any = [];

    while (currentDate <= endDate) {
        let dateStr = currentDate.toISOString().split('T')[0];
        if (!existingDates.has(dateStr)) {
            missingDates.push(dateStr);
        }
        currentDate.setDate(currentDate.getDate() + 1);
    }

    // Add missing dates with count 0
    missingDates.forEach(dateStr => {
        dataCopy.push({
            count: 0,
            day: dateStr
        });
    });

    // Sort the data by day in ascending order
    dataCopy.sort((a: any, b: any): any => {
        const dateA: any = new Date(a.day);
        const dateB: any = new Date(b.day);
        return dateA - dateB;
    });

    return dataCopy;
}



// Helper function to get ISO week number
function getWeekNumber(date: any): any {
    const firstJan: any = new Date(date.getFullYear(), 0, 1);
    const pastDaysOfYear: any = (date - firstJan) / 86400000;
    return Math.ceil((pastDaysOfYear + firstJan.getDay() + 1) / 7);
}



const months = [
    "January", "February", "March", "April",
    "May", "June", "July", "August",
    "September", "October", "November", "December"
];

// Function to get index number of a month
function getMonthIndex(monthName: any) {
    return months.indexOf(monthName);
}

export const getStartAndEndDateOfWeek = (weekNumber, monthName) => {
    const currentYear = new Date().getFullYear();

    // Create a date object set to the first day of the year
    const firstDayOfYear = new Date(currentYear, 0, 1);
    const dayOfWeek = firstDayOfYear.getDay(); // 0 (Sunday) to 6 (Saturday)

    // Calculate how many days to add to get to the first day of the year's week
    const firstWeekStart = new Date(firstDayOfYear);
    firstWeekStart.setDate(firstDayOfYear.getDate() + 1);

    // Calculate the start and end date of the given week
    let startDate: any = new Date(firstWeekStart);
    startDate.setDate(firstWeekStart.getDate() + (weekNumber - 1) * 7);

    let endDate: any = new Date(startDate);
    endDate.setDate(startDate.getDate() + 6);

    startDate = startDate.toISOString().split('T')[0]
    endDate = endDate.toISOString().split('T')[0]

    const index = getMonthIndex(monthName);
    let checkingDates = { startDateMonth: new Date(startDate), endDateMonth: new Date(endDate) }
    if (
        checkingDates.startDateMonth.getMonth() < index
    ) {
        let [year, month, day] = startDate.split('-')
        startDate = `${year}-0${index + 1}-01`
    }
    if (
        checkingDates.endDateMonth.getMonth() > index
    ) {
        let [year, month, day] = endDate.split('-')
        endDate = `${year}-${index}-${(new Date(year, index + 1, 0)).getDate()}`
    }
    return {
        startDate: startDate,
        endDate: endDate
    };
}