export interface MentionUser {
  userId: string;
  name: string;
  email: string;
  chatId: string;
  profilePicUrl : string;
}

export interface User {
  _id: string;
  firstName: string;
  lastName: string;
  profilePicUrl: string;
  email: string;
}

export interface UserAssociationData {
  _id: string;
  userId: string;
  result: User[];
  __v: number;
}
export interface ApiResponse {
  statusCode: string;
  message: string;
  data: UserAssociationData;
}

export interface MentionUser {
  userId: string;
  name: string;
  email: string;
  chatId: string;
  profilePicUrl : string;
}

export interface QuillEditorWithMentionsProps {
  value: string;
  setValue: (value: string) => void;
  placeholder?: string;
  readOnly?: boolean;
  defaultValue?: string;
  customClass?: string;
  taskId?: string;
  mentionedUsers?: (users: MentionUser[]) => void;
}