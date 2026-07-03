const isValidNumInRange = (value: string | number, maxLim: number) => {
    if (isNaN(Number(value))) return false
    if (Number(value) >= 0 && Number(value) <= maxLim) {
        return true
    } else {
        return false
    }
}

function isValidDateOfBirth(dateOfBirth: string): boolean {
    // Calculate today's date
    const today = new Date();

    // Convert dateOfBirth string to Date object
    const dob = new Date(dateOfBirth);

    // Calculate the age by subtracting the date of birth from today
    const ageDiffMilliseconds = today.getTime() - dob.getTime();
    const ageDate = new Date(ageDiffMilliseconds); // Convert the difference to a date

    const years = ageDate.getUTCFullYear() - 1970; // Extract the year from the date

    // Check if the calculated age is greater than or equal to 18
    return years >= 18;
}


function isDateLessThanOrEqualToToday(inputDate: string) {
    // Parse the input date
    const parsedInputDate = new Date(inputDate);

    // Get today's date
    const today = new Date();

    // Set the time to midnight for both dates to compare only the dates, not the time
    today.setHours(0, 0, 0, 0);
    parsedInputDate.setHours(0, 0, 0, 0);

    // Compare the dates
    return parsedInputDate <= today;
}




const isValidEmail = (email: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const isvalid = regex.test(email)
    return isvalid;
}


const isValidName = (name: string) => {
    const nameRegex = /^[A-Za-z ]+$/;
    const isvalid = nameRegex.test(name)
    return isvalid;
}

const checkUsersAndReturnDuplicateEmails = (usersList: any) => {
    const emailSet = new Set();
    const duplicateUsers = []
    for (const entry of usersList) {
        const email = entry.email;
        if (emailSet.has(email)) {
            if (!duplicateUsers.includes(email)) {
                duplicateUsers.push(email)
            }
        } else {
            emailSet.add(email);
        }
    }
    return duplicateUsers
}

const checkUsersAndReturnDuplicateIds = (usersList: any) => {
    const employeeIdSet = new Set();
    const duplicateUsers = [];

    for (const entry of usersList) {
        const employeeId = entry?.employeeId;

        if (employeeId !== undefined && employeeId !== null && employeeId !== '') {
            if (employeeIdSet.has(employeeId)) {
                if (!duplicateUsers.includes(employeeId)) {
                    duplicateUsers.push(employeeId);
                }
            } else {
                employeeIdSet.add(employeeId);
            }
        }
    }

    return duplicateUsers;
};


const isValidPhoneNumber = (number: string) => {
    const phoneNumberRegex = /^(\d{10}|\d{3}-\d{3}-\d{4})$/;
    const isvalid = phoneNumberRegex.test(number)
    return isvalid;
}

const isValidPhoneNumberCrm = (number: string) => {
    const phoneNumberRegex = /^(\+?\d{11,15})$/;
    return phoneNumberRegex.test(number);
};

const isValidLinkedIn = (url: string) => {
    const linkedinRegex = /^(https?:\/\/)?(www\.)?linkedin\.com\/.+/i;
    return linkedinRegex.test(url);
};

export {
    isValidDateOfBirth, isDateLessThanOrEqualToToday, isValidNumInRange,
    isValidEmail, checkUsersAndReturnDuplicateEmails, checkUsersAndReturnDuplicateIds,
    isValidName, isValidPhoneNumber, isValidLinkedIn, isValidPhoneNumberCrm
}
