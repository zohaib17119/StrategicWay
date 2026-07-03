import RenderAvatar from '../common/RenderAvatar'
import Button from '../common/Button'
import globalStyles from 'src/global.module.scss'
import { useNavigate } from 'react-router-dom'
import { IUserAPI } from 'src/types/auth'

interface IMentorshipRequestCard {
    action?: () => void
    requestType: "outgoing" | "incoming"
    requestStatus?: string,
    user: IUserAPI
    onIgnore?: () => void
    requestHeadline?: string,
    requestHeadlineColor?: "yellow" | "primary",
}

const MentorshipRequestCard = ({ requestType = "incoming", requestHeadlineColor='yellow', ...props }: IMentorshipRequestCard) => {
    const navigate = useNavigate();

    return (
        <div className={`${globalStyles.cardboxshadowqa} my-2`}>
            <div className='dflexCenter justify-content-between'>
                <div className='dflexCenter gap-3 my-1'>
                    <RenderAvatar name={`${props?.user?.firstName} ${props?.user?.lastName}`} image={props?.user?.profilePicUrl} varaint='round' size='medium' />
                    <div>
                        <p className='f22 graphik-semibold text-capitalize'> {props?.user?.firstName} {props?.user?.lastName} </p>
                        <p className='f18 c-gray graphik-light' style={{ lineHeight: 1 }}> {props?.user?.position} </p>
                        {
                            props.requestHeadline ?
                                <p className={`f18 c-${requestHeadlineColor} text-capitalize graphik-light`}> {props.requestHeadline}</p>
                                : ''
                        }
                    </div>
                </div>
                {
                    requestType === "incoming" ?
                        <div>
                            <Button color='primary' variant='filled' onClick={() => props?.action()} label='Accept' />
                            <div className='text-center mt-2'>
                                <span
                                    className='c-red cursor-pointer onhover-c-secondary'
                                    onClick={() => props?.onIgnore()}
                                >
                                    Ignore
                                </span>
                            </div>
                        </div>
                        :
                        <div>
                            <Button color='primary' variant='filled' label={props?.requestStatus} customClasses='text-capitalize' />
                            <div className='text-center mt-2'>
                                <span
                                    className='c-red cursor-pointer onhover-c-secondary'
                                    onClick={() => navigate(`/community/profile/${props?.user?._id}`)}
                                >
                                    View Profile
                                </span>
                            </div>
                        </div>
                }
            </div>
        </div>
    )
}

export default MentorshipRequestCard