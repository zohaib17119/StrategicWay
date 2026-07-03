
const EmployeesImportTypes = [
    {
        label: "Partial Import",
        value: "partial",
        note: 'For adding or updating user information. Choose this option if your user data file contains only some people from your organization(e.g. new users)'
    },
    {
        label: "Full Import",
        value: "full",
        note: 'For replacing all user data or updating hierarchy information. Choose this option if your user data file is complete, meaning it contains every person in your organization'
    },
];



export {
    EmployeesImportTypes,
}