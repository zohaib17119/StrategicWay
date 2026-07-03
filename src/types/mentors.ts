export enum MentorStatus {
  APPROVED = "approved",
}

export enum MentorDesignation {
  MANAGER = "Manager",
}

export interface MentorInterface {
  userId: string;
  name: string;
  email: string;
  description: string;
  designation: MentorDesignation;
  status: MentorStatus;
  timestamp: string;
  incomingMentorshipRequests?: {
    email: string;
    userId: string;
    status: IncomingMentorshipRequestType;
  }[];
}

enum MentorshipRequestStatus {
  APPROVED = "approved",
  PENDING = "pending",
  IGNORED = "ignored",
}

type IncomingMentorshipRequestType = {
  email: string;
  userId: string;
  status: MentorshipRequestStatus;
};
