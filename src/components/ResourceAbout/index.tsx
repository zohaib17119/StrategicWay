import { lazy, useEffect, useState } from "react";
import ResourceInfoCard from "../ResourceInfoCard";
import ResourceTeamMember from "../ResourceTeamMembers";
import { useParams } from "react-router-dom";
import { useFireStore } from "src/hooks/useFirestore";
import { useResourceGroup } from "src/hooks/form/useResourceGroup";
const SkeletonLoading = lazy(() => import("../SkeletonLoading"));
import ResourceAboutSkeletonLoader from "../SkeltonLoaders/ResourceAboutSkeletonLoader";
const ResourceAbout = () => {
  const { fireStore, query, where, collection, getDataFromFireStore } =
    useFireStore();
  const params = useParams();
  const [groupInfoOfFirebase, setGroupInfoOfFirebase] = useState(null);
  const {
    getGroupInfo,
    store: { groupInfo, status },
  } = useResourceGroup();

  const groupDetails = async () => {
    getGroupInfo();
    let resourceGroupChatQuery = query(
      collection(fireStore, `chat`),
      where("resourceGroupId", "==", params.id),
      where("type", "==", "resourceGroup")
    );
    let result = await getDataFromFireStore(resourceGroupChatQuery);
    if (result?.length > 0) {
      setGroupInfoOfFirebase(result[0]);
    }
  };

  useEffect(() => {
    groupDetails();
  }, []); // Fetch initial data when the component mounts

  return (
    <>
      <SkeletonLoading
        loaded={status === "pending" ? false : true}
        loader={<ResourceAboutSkeletonLoader />}
      >
        <>
          <ResourceInfoCard
            groupInfo={groupInfo}
            resourceImg="https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/graph22.png"
            varient="large"
          />
          <ResourceTeamMember
            members={groupInfo?.members}
            createdBy={groupInfo?.createdBy}
          />
        </>
      </SkeletonLoading>
    </>
  );
};

export default ResourceAbout;
