// define synthesia types here


export interface ISynthesia {
    [key: string]: any
}

export interface Video {
    callbackId: string,
    createdAt: number,
    ctaSettings: {
        label: string,
        url: string
    },
    description: string,
    download?: string,
    duration: string,
    id: string,
    lastUpdatedAt: number,
    status: string,
    title: string,workspace
    visibility: string
}

interface variables {
    id: string,
    label: string,
    type: string
}

export interface selectedTemplate {
    _id?: string,
    createdAt?: number,
    lastUpdatedAt?: number,
    title?: string,
    variables?: variables[],
    image?: string,
    video?: string,
}
