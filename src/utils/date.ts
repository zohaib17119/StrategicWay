import moment from 'moment'
const dateFormat = (date: string) => {
    return moment(date).format("YYYY MMMM DD")
}
const dateFormatShort = (date: string) => {
    return moment(date).format(("MM/DD/YYYY"))
}

const dateFormatQA = (date: string) => {
    return moment(date).format(("MMMM DD, YYYY"))
}

const dateFormatShortStringFormat = (date: string) => {
    return moment(date).format('MMM D, YYYY');
}
const dateFormatShortForWorkspace = (date: string) => {
    return moment(date).format(("MM/DD/YY"))
}

const dateInputFormat = (date: string) => {
    if (!date) return
    return moment(date).format('YYYY-MM-DD')
}

const dateTimeInputFormat = (date: string) => {
    if (!date) return;
    return moment(date).format('YYYY-MM-DDTHH:mm');
}



const getTimeFromUTCEST = (date: string) => {
    if (!date) return

    const utcDate = new Date(date);

    utcDate.setUTCHours(utcDate.getUTCHours() - 5); // EST is UTC-5

    const formattedTime = utcDate.toLocaleTimeString('en-US', {
        timeZone: 'America/New_York',
        timeStyle: 'short'
    });

    return formattedTime

}

const getTodayDate = () => {
    const today = new Date();
    const dd = String(today.getDate()).padStart(2, '0');
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const yyyy = today.getFullYear();
    return `${yyyy}-${mm}-${dd}`;
}
const getTodayDateWithOneHour = () => {
    const now = new Date();
    now.setHours(now.getHours() + 1); // add 1 hour

    const dd = String(now.getDate()).padStart(2, '0');
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const yyyy = now.getFullYear();
    const hh = String(now.getHours()).padStart(2, '0');
    const min = String(now.getMinutes()).padStart(2, '0');

    return `${yyyy}-${mm}-${dd} ${hh}:${min}`;
};

const getTodayDateTime = (): string => {
    const now = new Date();

    const dd = String(now.getDate()).padStart(2, "0");
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const yyyy = now.getFullYear();

    const hh = String(now.getHours()).padStart(2, "0");
    const min = String(now.getMinutes()).padStart(2, "0");

    return `${yyyy}-${mm}-${dd}T${hh}:${min}`;
};
const getTodayDateTimeWithOneHour = (): string => {
    const now = new Date();
    now.setHours(now.getHours() + 1); // Add 1 hour

    const dd = String(now.getDate()).padStart(2, "0");
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const yyyy = now.getFullYear();

    const hh = String(now.getHours()).padStart(2, "0");
    const min = String(now.getMinutes()).padStart(2, "0");

    return `${yyyy}-${mm}-${dd}T${hh}:${min}`;
};
const formatMatchupsDate = (dateStr: string) => {
    try {
        const date = new Date(dateStr);
        if (isNaN(date.getTime())) {
            throw new Error("Invalid date format");
        }
        const options: Intl.DateTimeFormatOptions = {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: 'numeric',
            minute: 'numeric',
            hour12: true
        };
        return new Intl.DateTimeFormat('en-US', options).format(date);
    } catch (error) {
        console.error("Error formatting date:", error);
        return "Invalid date";
    }
};


const getTodayDateForInput = () => {
    return moment().format('YYYY-MM-DD');
}
const getCurrentMonthYearForInput = () => {
    return moment().format('YYYY-MM');
}

const getOneMonthPrevDateForInput = () => {
    const oneMonthAgo = moment().subtract(1, 'months');
    const oneMonthAgoFormatted = oneMonthAgo.format('YYYY-MM-DD');
    return oneMonthAgoFormatted
}

const getFirstDateOfCurrentMonth = () => {
    const firstDateOfCurrentMonth = moment().startOf('month');
    const firstDateOfCurrentMonthFormatted = firstDateOfCurrentMonth.format('YYYY-MM-DD');
    return firstDateOfCurrentMonthFormatted;
}
const getFirstDayOfCurrentYear = () => {
    const firstDayOfYear = moment().startOf('year'); // Start of the current year
    const firstDayOfYearFormatted = firstDayOfYear.format('YYYY-MM-DD');
    return firstDayOfYearFormatted;
}


const calculateAge = (dateOfBirth) => {
    const dob = new Date(dateOfBirth);
    const today = new Date();

    let age = today.getFullYear() - dob.getFullYear();
    const dobMonth = dob.getMonth();
    const todayMonth = today.getMonth();

    if (todayMonth < dobMonth || (todayMonth === dobMonth && today.getDate() < dob.getDate())) {
        age--;
    }

    return age;
}

function padZero(number: number) {
    // Helper function to pad single-digit numbers with a leading zero
    return number < 10 ? `0${number}` : `${number}`;
}

function getTimeFromDate(inputDate: string) {
    const date = new Date(inputDate);
    const hours = date.getHours();
    const minutes = date.getMinutes();
    // Format the time as HH:MM:SS
    const formattedTime = `${padZero(hours)}:${padZero(minutes)}`;
    return formattedTime;
}

const getCurrentMonthAndYear = () => {
    let currentDate = new Date();
    let currentMonth = currentDate.getMonth() + 1; // Adding 1 because getMonth() returns zero-based index
    let currentYear = currentDate.getFullYear();
    let formattedMonth = currentMonth < 10 ? '0' + currentMonth : currentMonth;
    let formattedDate = currentYear + '-' + formattedMonth;
    return formattedDate
}

const convertDateTimeToISOString = (date: string | number | Date,) => {
    // Local date-time string
    const localDateString = date;

    // Create a Date object from the local date-time string
    const localDate = new Date(localDateString);

    // Adjust time to be in UTC format
    const utcOffset = localDate.getTimezoneOffset() * 60000; // Offset in milliseconds
    const utcDate = new Date(localDate.getTime() - utcOffset);

    // Format to ISO string in the desired format
    const isoString = utcDate.toISOString();
    return isoString;
}

// Function to make a ISO date string to UTC ISO string
const convertDateISOToUTCISOString = (isoString: string | number | Date) => {
    // Parse the ISO string into a Date object
    const date = new Date(isoString);

    const fiveHoursInMilliseconds = 5 * 60 * 60 * 1000;

    // Check if date parsing is successful
    if (isNaN(date.getTime())) {
        throw new Error(`Invalid date string: ${isoString}`);
    }

    // Add the specified number of milliseconds
    date.setTime(date.getTime() - fiveHoursInMilliseconds);

    // Convert the updated Date object back to an ISO string
    return date.toISOString();
};

const handleWorkspaceStatus = (body: {
    startDate: Date | string;
    endDate: Date | string;
}) => {

    // Convert to Date objects if they're strings
    const startDate = new Date(body.startDate);
    const endDate = new Date(body.endDate);
    const currentDate = new Date();

    // (Optional) Zero out hours if you only compare by the calendar day
    startDate.setHours(0, 0, 0, 0);
    endDate.setHours(0, 0, 0, 0);
    currentDate.setHours(0, 0, 0, 0);

    // 1) UPCOMING
    if (currentDate < startDate) {
        return "UPCOMING";
    }

    // 2) ARCHIVE
    if (currentDate > endDate) {
        return "ARCHIVE";
    }

    // 3) ACTIVE
    return "ACTIVE";
};


export {
    dateFormat,
    dateFormatShort,
    dateFormatQA,
    dateInputFormat,
    getTimeFromUTCEST,
    getTodayDateForInput,
    getOneMonthPrevDateForInput,
    getFirstDateOfCurrentMonth,
    calculateAge,
    getTimeFromDate,
    getTodayDate,
    dateFormatShortForWorkspace,
    getCurrentMonthAndYear,
    getCurrentMonthYearForInput,
    dateFormatShortStringFormat,
    convertDateTimeToISOString,
    convertDateISOToUTCISOString,
    formatMatchupsDate,
    getFirstDayOfCurrentYear,
    handleWorkspaceStatus,
    getTodayDateTime,
    dateTimeInputFormat,
    getTodayDateWithOneHour,
    getTodayDateTimeWithOneHour,
};

