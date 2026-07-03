export interface postInfoInterface {
  categories: [],
  comments: [],
  communities: communityInterface[],
  communityUsers: communityUser[],
  feeds: feedInterface[],
  files: fileInterface[],
  polls: [],
  postChildren: [],
  posts: postInterface[],
  users: userInterface[],
  videoStreaming: []
}

export interface communityInterface {
  avatarFileId: string | null,
  categoryIds: [string],
  channelId: string,
  createdAt: string,
  description: string,
  displayName: string,
  hasFlaggedComment: boolean,
  hasFlaggedPost: boolean,
  isDeleted: boolean,
  isJoined: boolean,
  isOfficial: boolean,
  isPublic: boolean,
  membersCount: number,
  metadata: {},
  moderatorMemberCount: number,
  needApprovalPostCreation: boolean,
  onlyAdminCanPost: boolean,
  path: string,
  postsCount: number,
  tags: [string],
  updatedAt: string,
  userId: string,
  _id: string
}

export interface communityUser {
  channelId: string,
  communityId: string,
  communityMembership: string,
  createdAt: string,
  isBanned: boolean,
  lastActivity: string,
  permissions: [],
  roles: [],
  updatedAt: string,
  userId: string
}

export interface feedInterface {
  createdAt: string,
  feedId: string,
  feedType: string,
  postCount: number,
  targetId: string,
  targetType: string,
  updatedAt: string
}

export interface fileInterface {
  attributes: {
    extension: string,
    metadata: {
      exif: {
        DateTimeOriginal: string
      },
      gps: {
        lat: number | null,
        lng: number | null
      },
      height: number,
      isFull: boolean,
      orientation: number,
      width: number
    },
    mimeType: string,
    name: string,
    size: number
  },
  createdAt: string,
  fileId: string,
  fileUrl: string,
  type: string,
  updatedAt: string
}

export interface metadataInterface {
  mentionees?: mentioneeInterface[],
  isRewardPost?: boolean | undefined,
  originalPostId?: string | undefined,
  sharers?: sharersInterface[]
}

export interface sharersInterface {
  userId: string
}

export interface dataInterface {
  text: string,
  images?: string[],
  videos?: string[]
}

export interface reactionInterface {
  createdAt: string,
  reactionId: string,
  reactionName: string,
  userId: string
}

export interface commentInterface {
  children?: [],
  childrenNumber?: number,
  commentId: string,
  createdAt?: string,
  data: dataInterface,
  dataType?: string,
  editedAt?: string,
  flagCount?: number,
  hashFlag?: null,
  isDeleted?: boolean,
  mentionees?: mentioneeInterface,
  path?: string,
  reactions?: reactionInterface[],
  reactionsCount?: number,
  referenceId?: string,
  referenceType?: string,
  segmentNumber?: string,
  updatedAt?: string,
  userId: string,
  _id: string
}

export interface postInterface {
  children: [],
  comments: string[],
  commentsCount: number,
  createdAt: string,
  data: dataInterface,
  dataType: string,
  editedAt: string,
  feedId: string,
  flagCount: number,
  hasFlaggedChildren: boolean,
  hasFlaggedComment: boolean,
  hashFlag: null,
  isDeleted: boolean,
  mentionees: [],
  metadata: metadataInterface,
  myReactions: [],
  path: string,
  postId: string,
  postedUserId: string,
  reactions: reactionInterface[],
  reactionsCount: number,
  sharedCount: number,
  tags: [string],
  targetId: string,
  targetType: string,
  updatedAt: string,
  _id: string
}

export interface mentioneeInterface {
  type: string,
  userType: string,
  userIds: string[]
}

export interface userInterface {
  avatarFileId: string | null,
  createdAt: string,
  displayName: string,
  flagCount: number,
  hashFlag: null,
  isDeleted: boolean,
  isGlobalBan: boolean,
  metadata: {},
  path: string,
  permissions: [],
  roles: [],
  updatedAt: string,
  userId: string,
  _id: string
}

export enum referenceType {
  post = "post",
  message = "message",
  comment = "comment"
}