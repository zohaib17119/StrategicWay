export interface IuserAssociation {
    _id: string
    userId: string
    associatedUserIds: [IassociatedUserIds]
}
interface IassociatedUserIds {
    firstName: string
    lastName: string
    _id: string
}



export interface IUserAssociation {
    _id: string
    userId: string
    associatedUserIds: [IassociatedUserIds]
}
interface IAssociatedUserIds {
    firstName: string
    lastName: string
    _id: string
}
