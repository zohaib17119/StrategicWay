import Styles from './styles.module.scss'
import Button from '../common/Button'
import { AiOutlineLike } from "react-icons/ai";
import { FaRegComment } from "react-icons/fa";
import { RiShareForwardLine } from "react-icons/ri";
import Heading from '../common/Heading';

interface IResourcePostCard{
    CoverPhoto:string,
    postOwnerImg:string,
    postOwnerName:string,
    postedTime:string,
    PostContent:string,
    onClick?: any;
}

const ResourcePostCard = ({CoverPhoto,postOwnerImg,postOwnerName ,postedTime,PostContent , onClick }:IResourcePostCard) => {
    return (
        <>
            <div className={Styles.resourceCard} onClick={onClick}>
                <div className={Styles.coverImg}>
                    <img
                        src={CoverPhoto}
                        alt="cover photo"
                    />
                </div>
                <div className={Styles.postContentWrapper}>
                    <Heading label="TOP POST" variant='heading6' />
                    <div className={Styles.postshead}>
                        <div className={Styles.postOwner}>
                            <div className={Styles.userImg}>
                                <img
                                    src={postOwnerImg}
                                    alt="User Avatar"
                                    className={Styles.SmallImg}
                                />
                            </div>
                            <div>
                                <h4>{postOwnerName}</h4>
                                <p>{postedTime}</p>
                            </div>
                        </div>
                    </div>

                    <div className={Styles.postContent}>
                        <p>{PostContent}</p>
                    </div>

                    <div className={`${Styles.dflexSpaceBt} ${Styles.postActionBtns}`}>
                        <Button
                            label="Like"
                            variant="transparent"
                            color={"darkGrayColor"}
                            icon={<AiOutlineLike />}
                        />
                        <Button
                            label="Comments"
                            variant="transparent"
                            color="darkGrayColor"
                            icon={<FaRegComment />}
                        />
                        <Button
                            label="Share"
                            variant="transparent"
                            color="darkGrayColor"
                            icon={<RiShareForwardLine />}
                        />
                    </div>
                </div>
            </div>
        </>
    )
}

export default ResourcePostCard