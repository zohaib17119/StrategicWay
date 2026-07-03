
interface IUser {
    _id: string,
    email: string,
    first_name: string,
    last_name: string,
}

interface ICourse {
    _id: string,
    title: string,
    number_of_lessons: string,
}
export interface ICertificate {
    _id?: string,
    status?: string,
    endDate?: string,
    sent: boolean,
    startDate: string,
    user: IUser,
    course: ICourse,
}

export interface IQuiz {
    _id?: string,
    certificate?: string,
    course?: string,
    createdAt?: string,
    survey?: string,
}