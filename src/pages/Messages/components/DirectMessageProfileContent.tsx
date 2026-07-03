import React, { useEffect, useMemo, useState } from "react";
import DirectChatUserProfile from "./DirectChatUserProfile";
import { FileStorage } from "src/Services/FileStorage.service";
import { useAuth } from "src/hooks/useAuth";

interface IDirectChatMessageProps {
  chatMateId: string;
  businessId: string;
}

const ProfileContent = ({ chatMateId, businessId }: IDirectChatMessageProps) => {
  const { userProfiles, fetchAssociationsByIdsIfMissing } = useAuth()
const [chatMateData,setChatMateData] = useState(null)
  
  useEffect(() => {
    if (!userProfiles?.length) return
    let lmchatMateData = userProfiles.find((u) => u._id === chatMateId)
    setChatMateData(lmchatMateData)
  }, [userProfiles,chatMateId])

  // If not in cache, fetch it
  useEffect(() => {
    if (!chatMateId || chatMateData) return;
    fetchAssociationsByIdsIfMissing([chatMateId]);
  }, [chatMateId, chatMateData, fetchAssociationsByIdsIfMissing, userProfiles]);

  const username = useMemo(
    () =>{
     return `${chatMateData?.firstName || ""} ${chatMateData?.lastName || ""}`.trim() ||
      "Anonymous"
    },
    [chatMateData]
  );
  return (
    <DirectChatUserProfile
      userImg={FileStorage.userProfileGet(businessId, chatMateId)}
      username={username}
      userId={chatMateId}
      businessId={businessId}
    />
  );
};

export default React.memo(ProfileContent);
