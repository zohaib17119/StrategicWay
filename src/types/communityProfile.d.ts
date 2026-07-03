export interface ICommunityUser {
    _id: string
    reward:any
    totalFollowers:number
    totalFollowing:number
    profilePicUrl: string 
    coverPicUrl: string  
    addressDetails: string 
    recognition: any 
    mentorship: Mentor  
    skills: string[]
}

export interface Mentor {
    description: string 
    designation: string 
    status: mentorshipRequestStatus
}
export enum mentorshipRequestStatus {
    PENDING = "pending",
    APPROVED = "approved",
    IGNORED = "ignored"
  }