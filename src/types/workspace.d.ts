import { Pagination } from "src/types/api";

interface IWorkspaceFolder {
  _id: string;
  workspace: string;
  updatedAt: string;
  name: string;
  isDeleted: boolean;
  createdAt: string;
  files?: IWorkspaceFile[];
}

export interface IWorkspaceParticipant {
  firstName: string;
  lastName: string;
  participantType: string;
  profilePicUrl: string;
  _id: string;
}
export interface IWorkspaceSession {
  createdAt: string;
  participants: IWorkspaceParticipant[];
  sessionStatus: string;
  _id: string;
}
export interface IWorkspace {
  _id: string;
  name: string;
  description: string;
  photoUri: string;
  goal: string;
  host: string;
  cohosts: string[];
  listeners: string[];
  startDate: string;
  startTime: string;
  endDate: string;
  hmsroomId: string;
  host?: string;
  workspacesession: IWorkspaceSession;
  folders?: IWorkspaceFolder[];
  workspacesession?: IWorkspaceSession;
  performanceGoalId?: string;
  isArchive: boolean;
  sportsOponentId: string;
  sportsTeamId: string;
  sports: string;
  status : string;
  workspaceId: string;
  isDeleted: boolean;
  participants: IWsChatParticipants[];
}

export interface IWorkspaceApi extends IWorkspace{
  createdBy : string;
  updatedBy : string;
}

export interface IWorkspaceSession {
  _id: string;
  participants: IWorkspaceSessionParticipants[];
  sessionStatus: string;
  createdAt: string;
}

export interface IWorkspaceSessionParticipants {
  _id: string;
  firstName: string;
  lastName: string;
  participantType: string;
}
export interface IWorkspaceFileUpload {
  workspace_name?: string;
  workspace_id: string;
  folder_name?: string;
  file: File;
  name?: string;
  folderId?: string;
  type?: string;
  extension?: string;
  isNavigate?: boolean
  url?: string | null;
}

export interface IWorkspaceFile {
  _id: string;
  name: string;
  url: string;
  size: number;
  type: string | null;
  extension: string;
  folder: string;
  workspaceId: string;
  createdAt: string;
  comments?: IComments;
  favUserIds?: string[];
  fav?: boolean;
  commentCount?: number;
  play?: {
    _id: string;
    strategyName: string | null;
    strategyDescription: string | null;
    meta: any
  }
}

export interface IPollOptions {
  _id: string;
  name: string;
  count?: number;
  image_url?: string;
}

export interface IWorkspacePollAnswer {
  workspaceId: string;
  question: string;
  allow: boolean;
  answer: string;
  pollId: string;
  userId: any;
  businessId: string;
  isDeleted: boolean;
  createdBy: string;
  updatedBy: string;
}

export interface IPoll {
  chartType?: string;
  anonymous?: boolean;
  workspacePollsAnswer: IWorkspacePollAnswer[];
  options: IPollOptions[];
  createdBy?: string;
  allow?: boolean;
  workspaceId?: string;
  answer?: string;
  createdAt: string;
  isDeleted: boolean;
  question: string;
  updatedAt: string;
  isEnded: boolean;
  workspace: string;
  _id: string;
}

export interface IBrandAssets {
  _id?: string;
  businessId: Schema.Types.ObjectId | null;
  category: string;
  values: any[];
  type: string;
  isDeleted?: boolean;
  createdBy: Schema.Types.ObjectId | User | null;
  updatedBy: Schema.Types.ObjectId | User | null;
  createdAt?: string;
  updatedAt?: string;
}

interface IComments {
  createdAt: string;
  file: string;
  isDeleted: boolean;
  updatedAt: string;
  _id: string;
  comments: ICommentBody[];
}
interface ICommentBody {
  comment: string;
  commentBy: ICommentBy;
  like: number;
  _id: string;
  reply: IAnswerBody[];
}

interface IAnswerBody {
  answer: string;
  answerBy: string;
  _id: string;
}

interface ICommentBy {
  first_name: string;
  last_name: string;
  gender: string;
  email: string;
  _id: string;
}

///// Workspace Agenda Interface
interface IAgenda {
  agenda: string;
  _id: string;
}

export interface IWorkspaceAgenda {
  _id: string;
  workspace: string;
  isDeleted: boolean;
  agenda: IAgenda[];
  createdAt: string;
  updatedAt: string;
}

interface IAnnotationReplies {
  from: {
    _id: string;
    profilePicUrl: string;
    firstName: string;
    lastName: string;
  };
  text: string;
  _id: string;
  createdOn: Date;
}
export interface AnnotationComment {
  data: {
    id: number;
    text: string;
    type: string;
    replies?: IAnnotationReplies[]; // You might want to create an interface for replies as well
    likes?: string[]; // You might want to create an interface for likes as well
  };
  geometry: {
    height: number;
    type: string;
    width: number;
    duration: string;
    x: number;
    y: number;
  };
  createdBy?: {
    _id: string;
    profilePicUrl: string;
    firstName: string;
    lastName: string;
  };
  _id?: string;
  createdOn?: Date;
  updatedOn?: Date;
}

export interface IWorkspacePollParams extends Pagination {
  workspaceId?: string;
  searchText?: string;

}

export type CustomToggleProps = {
  children?: React.ReactNode;
  onClick?: (event: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => unknown;
};

export type CustomMenuProps = {
  children?: React.ReactNode;
  style?: React.CSSProperties;
  className?: string;
  labeledBy?: string;
};

export interface IWorkspaceDropdown {
  _id: string;
  name: string;
  photoUri: string;
  lastMessageText: string;
  createdAt: any
}

interface IWsChatParticipants {
  _id: string;
  name : string;
  participantType: "cohost" | "host" | "guest";
}

export interface IWSChatData {
  _id: string;
  name: string;
  status: 'Active';
  participants: IWsChatParticipants[]
  workspaceId: string;
  photoUri: string;
}

export interface IWSChatInfo {
  businessId: string;
  name: string;
  participants: IWsChatParticipants[]
  photoUri: string;
  status: 'Active';
  workspaceId: string;
}