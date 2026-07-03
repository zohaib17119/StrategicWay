import RenderAvatar from '../common/RenderAvatar'
import Button from '../common/Button'
import globalStyles from 'src/global.module.scss'
import Styles from './styles.module.scss'
import { IUserAPI } from 'src/types/auth'
import { IMentorshipRecommendationsAPi } from 'src/types/mentorship'

interface IMentorMenteeCard {
    mentorTopLeftHeading: string
    mentorTopLeftHeadingColor?: "primary" | "yellow"
    user: IUserAPI | IMentorshipRecommendationsAPi,
    rightBtnText?: string
    rightBtnAction?: () => void
}

const MentorMenteeCard = (
    {
        mentorTopLeftHeadingColor = "primary",
        rightBtnText = "Message",
        rightBtnAction = () => { return null },
        user,
        ...props
    }: IMentorMenteeCard) => {
    return (
        <div className={`${globalStyles.cardboxshadowqa} ${Styles.mentorMenteeCardMain}`}>
            <p className={`${Styles.mentorHeading} f14 graphik-reg ${mentorTopLeftHeadingColor === "primary" ? 'c-primary' : 'c-yellow'} `}>{props.mentorTopLeftHeading}</p>
            <div className={`${Styles.mentorDetailMain} dflexCenter my-2`}>
                <RenderAvatar name={`${user?.firstName} ${user?.lastName}`} image={user?.profilePicUrl} size='small' varaint='round' />
                <div className={Styles.mentorNameDesg}>
                    <h3 className='f20 graphik-semibold text-capitalize'>{user?.firstName} {user?.lastName}</h3>
                    <p className='f16 graphik-reg c-gray'>{user?.position}</p>
                </div>
            </div>
            <div className={'dflexCenter justify-content-between'}>
                <Button label='View Profile' type='button' variant='transparent' color='primary' size='smallBtn' />
                <Button label={rightBtnText} type='button' variant='filled' color='primary' size='smallBtn' onClick={rightBtnAction} />
            </div>
        </div>
    )
}

export default MentorMenteeCard