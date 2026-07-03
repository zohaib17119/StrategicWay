interface Video {
    courseId: string,
    createdAt: Date,
    index: number,
    isDeleted: boolean,
    source: string
    updatedAt: Date,
    videoTitle: string
    _id: string
}

interface Instructor {
    _id: string,
    email: string,
    password: string,
    role: string,
    first_name: string,
    last_name: string,
    date_of_birth: string,
    phone: string,
    permissions: Array<string>,
    createdBy: string,
    verified: boolean,
    status: boolean,
    createdAt: string,
    updatedAt: string
}

interface courseVideo {
    _id: string,
    videoTitle: string,
    courseId: string,
    source: string,
    index: number,
    isDeleted: false,
    createdAt: string,
    updatedAt: string
}

export interface ICourse {
    _id?: string,
    title: string,
    number_of_lessons: number,
    duration: string,
    instructor: Array<Instructor>,
    details: string,
    description: string,
    thumbnail: string,
    attachment?: string[],
    isPublish: boolean,
    isArchive: boolean,
    isDeleted: boolean,
    createdAt: string,
    updatedAt: string,
    courseVideo?: Array<courseVideo>,
    totalViews?: number,
    type?: string,
    lessons?: [],
    prompt?: string[]
}
