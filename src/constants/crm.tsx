export enum CrmLifeCycleStages {
    Approach = "Approach",
    Discovery = "Discovery",
    ValueProposition = "Value Proposition",
    Close = "Close/Won",
    Pending = "Pending",
    Lost = "Lost",
}



export enum CONTACTS_SOURCE {
    APOLLO = "APOLLO",
    stretegic = "stretegic",
    FILE = "FILE",
    QUICK_BOOKS = "QUICK_BOOKS",
}

const dealStagesArr = [
    {
        _id: 'Approach',
        title: 'Approach'
    },
    {
        _id: 'Discovery',
        title: 'Discovery'
    },
    {
        _id: 'Value Proposition',
        title: 'Value Proposition'
    },
    {
        _id: 'Close/Won',
        title: 'Close/Won'
    },
    {
        _id: 'Pending',
        title: 'Pending'
    },
    {
        _id: 'Lost',
        title: 'Lost'
    }
]

//delete once dynamic
const crmSourcesTemp = [
    {
        _id: "all",
        title: 'All Sources',
    },
    {
        _id: CONTACTS_SOURCE.stretegic,
        title: 'Created in stretegic',
    },
    {
        _id: CONTACTS_SOURCE.FILE,
        title: 'Uploaded from File',
    },
    {
        _id: CONTACTS_SOURCE.APOLLO,
        title: 'Gathered by Robi',
    },
    {
        _id: CONTACTS_SOURCE.QUICK_BOOKS,
        title: 'Uploaded from Quick Books',
    }
]



//delete once dynamic
const crmListsTemp = [
    {
        _id: "all",
        title: 'All Lists',
    },
    {
        _id: "Created in stretegic",
        title: 'Created in stretegic',
    },
    {
        _id: "Uploaded from File",
        title: 'Uploaded from File',
    },
    {
        _id: "Gathered by Robi",
        title: 'Gathered by Robi',
    }
]


export {
    dealStagesArr, crmSourcesTemp, crmListsTemp
}