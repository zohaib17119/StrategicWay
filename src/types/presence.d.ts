export interface IPresenceInfo {
    presenceId: string;
    lastSeen: string;
    status:  string;
    isSubscribedToPresence: boolean;
  }

export interface IPresenceResponseData {
    state: string;
    last_changed: string;
    status:  string;
  }