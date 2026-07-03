export const getDateRange = (type: 'all' | 'week' | 'this-month' | 'last-month' | 'custom' | string ) => {
    let fromDate = null;
    let toDate = new Date();
    
    switch (type) {
        case "all":
            toDate = new Date();
            fromDate = new Date(Date.UTC(2010, 0, 1)); // '1/1/2010' ko UTC mein convert kiya
            return {
                fromDate: fromDate ? fromDate.getTime() : null,
                toDate: toDate ? (toDate.getTime() + 86399999) : null
            };
        case "week":
            fromDate = new Date();
            fromDate.setUTCDate(toDate.getUTCDate() - 7);
            fromDate.setUTCHours(0,0,0,0)
            toDate.setUTCDate(toDate.getDate() - 1)
            toDate.setUTCHours(23, 59, 59, 999)
            break;
        case "this-month":
            fromDate = new Date(Date.UTC(toDate.getUTCFullYear(), toDate.getUTCMonth(), 1));
            break;
        case "last-month":
            fromDate = new Date(Date.UTC(toDate.getUTCFullYear(), toDate.getUTCMonth() - 1, 1));
            toDate = new Date(Date.UTC(toDate.getUTCFullYear(), toDate.getUTCMonth(), 0, 23, 59, 59, 999));
            break;
        case "custom":
            fromDate = new Date(Date.UTC(toDate.getUTCFullYear(), toDate.getUTCMonth() - 1, 1));
            toDate = new Date(Date.UTC(toDate.getUTCFullYear(), toDate.getUTCMonth(), 0, 23, 59, 59, 999));
            break;
    }

    return {
        fromDate: fromDate ? fromDate.getTime() : null,
        toDate: toDate ? toDate.getTime() : null
    };
}