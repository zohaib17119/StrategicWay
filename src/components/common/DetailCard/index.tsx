import { Col, Row } from 'react-bootstrap'
import RenderAvatar from '../RenderAvatar'
import Heading from '../Heading'
import globalStyles from 'src/global.module.scss'
import Styles from './styles.module.scss'
import { IUser } from 'src/types/auth'
import { dateFormat, getTimeFromDate } from 'src/utils/date'
import { MdDelete, MdModeEdit } from 'react-icons/md'
import { useEvent } from 'src/hooks/form/useEvent'
import { useNavigate } from 'react-router-dom'

const user1 = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/user1.png"
const user2 = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/user-2.png"
const user4 = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/user-1.png"
const user5 = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/user2.png"
const user6 = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/user3.png"

interface IDetailCard {
    mainImage?: string
    cardTitle: string
    description?: string
    usersList: IUser[]
    date: string
    time: string
    page?: "event" | "normal"
    id: string
}

const DetailCard = ({ page = "normal", ...props }: IDetailCard) => {


    const navigate = useNavigate();
    const { deletePost } = useEvent(null);

    const onEdit = () => {
        navigate(`/create-new-event?id=${props?.id}`)
    }

    return (
        <div>
            <Row className={`${globalStyles.cardboxshadowqa} ${Styles.detailCardMain}`}>
                <Col md={8} onClick={() => navigate(`/event-detail/${props?.id}`)}>
                    <div className={`${Styles.detailCardLeftMain} dflexCenter gap-2`}>
                        <RenderAvatar
                            size="large"
                            image={props?.mainImage} name={props.cardTitle} varaint="square"
                        />
                        <div className={`${Styles.card_dscp}`}>
                            <Heading label={props.cardTitle} customClasses="p-0 text-capitalize oneline-text" />
                            <div className="dflexCenter my-2">
                                {
                                    props?.usersList?.length ?
                                        props?.usersList?.slice(0, 2).map((user) => {
                                            return (
                                                <RenderAvatar
                                                    key={user._id}
                                                    size="x-small"
                                                    image={user?.profilePicUrl} name={`${user?.firstName} ${user?.lastName}`} varaint="round"
                                                />
                                            )
                                        })
                                        :
                                        <>
                                            <RenderAvatar
                                                size="x-small"
                                                image={user2} name={props.cardTitle} varaint="round"
                                            />
                                            <RenderAvatar
                                                size="x-small"
                                                image={user1} name={props.cardTitle} varaint="round"
                                            />
                                            <RenderAvatar
                                                size="x-small"
                                                image={user5} name={props.cardTitle} varaint="round"
                                            />
                                            <RenderAvatar
                                                size="x-small"
                                                image={user4} name={props.cardTitle} varaint="round"
                                            />
                                            <RenderAvatar
                                                size="x-small"
                                                image={user6} name={props.cardTitle} varaint="round"
                                            />
                                        </>
                                }
                            </div>
                        </div>
                    </div>
                </Col>
                {
                    page === "event" && props?.id ?
                        <Col md={4}>
                            <div className="dflexCenter gap-3 justify-content-end text-right c-gray">
                                <span className='f22 cursor-pointer d-block' onClick={onEdit}> <MdModeEdit />  </span>
                                <span className='f22 cursor-pointer' onClick={() => deletePost(props?.id)} > <MdDelete /> </span>
                            </div>
                            <div className="text-right c-gray mt-4">
                                <p className='f12'> {dateFormat(props?.date)}  </p>
                                <p className='f12'> {getTimeFromDate(props?.time)} </p>
                            </div>
                        </Col>
                        :
                        <Col md={4}>
                            <div className="text-right c-gray">
                                <p className='f12'> {dateFormat(props?.date)}  </p>
                                <p className='f12'> {getTimeFromDate(props?.time)} </p>
                            </div>
                        </Col>
                }
            </Row>
        </div>
    )
}

export default DetailCard