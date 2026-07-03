import Styles from "./styles.module.scss";
import moment from "moment";
import { RxHamburgerMenu } from "react-icons/rx";
import { FiEdit } from "react-icons/fi";
import SkeletonLoading from "src/components/SkeletonLoading";
import CampaignPostCardSkeleton from "src/components/SkeltonLoaders/CampaignPostCardSkeleton";
import { useNavigate, useParams } from "react-router-dom";
import { IoDocumentText, IoImageOutline, IoVideocam } from "react-icons/io5";
import { MdBusiness } from "react-icons/md";
import { FaXmark } from "react-icons/fa6";

function CampaignPostCard({
  CampaignPostData,
  setCampaignPostData,
  status,
  isMetaAdCampaign = false,
}: {
  CampaignPostData: any;
  setCampaignPostData: (v: any) => void;
  status: string;
  isMetaAdCampaign?: boolean;
}) {
  const navigate = useNavigate()
  const params = useParams()

  const getContentTypeIcon = (type: string) => {
    switch (type) {
      case 'IMAGE':
        return <IoImageOutline />;
      case 'VIDEO':
        return <IoVideocam />;
      case 'UGC':
        return <IoVideocam />;
      case 'IMAGE_TO_VIDEO':
        return <IoVideocam />;
      case 'DOCUMENT':
        return <IoDocumentText />;
      case "GMB":
        return <MdBusiness />;
      default:
        return <IoImageOutline />;
    }
  };

  const combinedContent = [
    ...(CampaignPostData?.images?.map((item) => ({ ...item, type: 'IMAGE' })) || []),
    ...(CampaignPostData?.videos?.map((item) => ({ ...item, type: 'VIDEO' })) || []),
    ...(CampaignPostData?.ugc?.map((item) => ({ ...item, type: 'UGC' })) || []),
    ...(CampaignPostData?.image_to_video?.map((item) => ({ ...item, type: 'IMAGE_TO_VIDEO' })) || []),
    ...(CampaignPostData?.documents?.map((item) => ({ ...item, type: 'DOCUMENT' })) || []),
    ...(CampaignPostData?.gmb?.map((item) => ({ ...item, type: 'GMB' })) || [])
  ];

  // Debug combined content
  console.log("Combined Content:", combinedContent);
  console.log("Combined Content Length:", combinedContent.length);

  const getDisplayTitle = (post: any) => {
    if (post?.type === "GMB") {
      return post?.summary || "No summary available";
    }
    if (post?.type === "UGC") {
      return post?.content || post?.summary || "UGC Video";
    }
    if (post?.type === "IMAGE_TO_VIDEO") {
      return post?.content || post?.summary || "Image to Video";
    }
    return post?.content || "No content available";
  };

  const handleEdit = (post: any) => {
    if (!post) return;
    if (post.type === "GMB") {
      navigate(`edit-gmb/${post.id}?type=${post.type}`);
    } else {
      const campaignTypeParam = isMetaAdCampaign ? "&campaignType=META_AD_CAMPAIGN" : "";
      navigate(`edit-post/${post.id}?type=${post.type}${campaignTypeParam}`);
    }
  };

  const HandleDeletePost = (post) => {
    if (!post || !post.type) return;

    const updatedImages = post.type === 'IMAGE'
      ? CampaignPostData.images?.filter((item) => item.id !== post.id) || []
      : CampaignPostData.images || [];

    const updatedVideos = post.type === 'VIDEO'
      ? CampaignPostData.videos?.filter((item) => item.id !== post.id) || []
      : CampaignPostData.videos || [];

    const updatedUgc = post.type === 'UGC'
      ? CampaignPostData.ugc?.filter((item) => item.id !== post.id) || []
      : CampaignPostData.ugc || [];

    const updatedImageToVideos = post.type === 'IMAGE_TO_VIDEO'
      ? CampaignPostData.image_to_video?.filter((item) => item.id !== post.id) || []
      : CampaignPostData.image_to_video || [];

    const updatedDocuments = post.type === 'DOCUMENT'
      ? CampaignPostData.documents?.filter((item) => item.id !== post.id) || []
      : CampaignPostData.documents || [];

    const updatedGMB = post.type === 'GMB'
      ? CampaignPostData.gmb?.filter((item) => item.id !== post.id) || []
      : CampaignPostData.gmb || [];

    setCampaignPostData({
      ...CampaignPostData,
      images: updatedImages,
      videos: updatedVideos,
      ugc: updatedUgc,
      image_to_video: updatedImageToVideos,
      documents: updatedDocuments,
      gmb: updatedGMB
    });
  };

  return (
    <>
      {combinedContent?.length ? combinedContent?.map((post: any, index: number) => (
        <SkeletonLoading key={post.id || index} loaded={status === "pending" ? false : true} loader={<CampaignPostCardSkeleton />}>
          <div className={Styles.CampaignPostCard}>
            <div className={Styles.PostNUmberingIcon}>
              <span><RxHamburgerMenu /></span>
              <span className={Styles.Number}>{index + 1}</span>
            </div>
            <div className={`${Styles.CampaignPostBox}`}>
              <div className={Styles.contentLeft}>
                <div>
                  <div className={Styles.iconWrapper}>{getContentTypeIcon(post?.type)}</div>
                </div>
                <div>
                  <h3 className={`${Styles.catt} c-primary graphik-reg`}>{post?.type} Post</h3>
                  <h4 className={`${Styles.title} graphik-reg f20`}>{getDisplayTitle(post)}</h4>
                  <p className={`c-gray`}>
                    {post?.datetime ? moment(post.datetime).format("MM/DD/YY [at] h:mm A") : "No date/time available"}
                  </p>
                </div>
              </div>

              <div className={`${Styles.contentRight}`}>
                <FiEdit onClick={() => handleEdit(post)} className="c-primary cursor-pointer" />
              </div>
            </div>
            <p className={`${Styles.PostDeleteIcon} f20 mt-1 cursor-pointer`} onClick={() => HandleDeletePost(post)}><FaXmark /></p>
          </div>
        </SkeletonLoading>
      )) : null}

      {!combinedContent?.length && status !== "pending" ? <div className={`${Styles.CampaignPostCard}`}>
        <div className={Styles.PostNUmberingIcon}>
          <span><RxHamburgerMenu /></span>
        </div>
        <div className={`${Styles.CampaignPostBox}`}>
          <div className={Styles.contentLeft}>
            <div>
              <h3 className={`${Styles.catt} c-primary graphik-reg`}>No File Data Found</h3>
              <p className={`c-gray`}>No content types available for this campaign</p>
            </div>
          </div>
          <div className={`${Styles.contentRight}`}>
            <FiEdit className="c-primary cursor-pointer" />
          </div>
        </div>
        <p className={`${Styles.PostDeleteIcon} f20 mt-1 cursor-pointer`}><FaXmark /></p>
      </div> : null}
    </>
  );
}

export default CampaignPostCard;