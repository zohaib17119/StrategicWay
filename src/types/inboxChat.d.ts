import { IUser } from "./auth";

interface IAttachments {
  _id: string;
  type: string;
  url: string;
}
interface IChatUser {
  _id: string;
  email: string;
  first_name: string;
  last_name: string;
  firstName: string;
  lastName: string;
  profilePicUrl: string;
}
interface IGroupAssociation {
  _id: string;
  groupName: string;
  type: string;
  subspaceMembers: string;
}
interface IWorkspaceAssociation {
  _id: string;
  name: string;
  description: string;
  photoUri: string;
  createdBy: string;
  host: string;
}

interface Conversation {
  admins?: string[];
  businessId: string;
  id?: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  lastSentMessage: string;
  lastSentSubspaceMessage: string;
  members: Object;
  membersId: string[];
  type: string;
  chatName: string;
  workspaceId?: string;
  subSpaces?: string[];
  fileId?: string;
  resourceGroupId?: string;
  liveRoomId?: string;
}

interface IInboxChat {
  businessId: string;
  chatName: string;
  createdAt: Date;
  createdBy: string;
  fileId: string;
  id: string;
  lastSentMessage: string;
  lastSentSubspaceMessage: string;
  members: Object;
  admins: Array;
  membersId: Array;
  type: string;
  updatedAt: Date;
  workspaceId: string;
}
interface IInboxGroupChat {
  businessId: string;
  chatName: string;
  createdAt: Date;
  createdBy: Date;
  fileId: string;
  id: string;
  lastSentMessage: string;
  lastSentSubspaceMessage: string;
  members: Object;
  admins: Array;
  membersId: Array;
  subSpaces: any;
  type: string;
  updatedAt: Date;
  workspaceId: any;
  resourceGroupId?: any;
  userImg?: string;
}

export interface ISubspaceParticipant {
  name: string;
  participantType: string;
  _id: string;
}