import Styles from "./styles.module.scss"
import { Col, Row } from 'react-bootstrap'
import Button from '../common/Button'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import { useEvent } from 'src/hooks/form/useEvent'
import RenderAvatar from '../common/RenderAvatar'
interface ICommunityEventCard {
    postOwner?: string;
    eventName?: string;
    eventSchedule?: string;
    varient?: string;
    btnText?: string;
    size?: string
    postPicture?: string
    _id?: string
}
const CommunityEventCard = ({ _id, postOwner, size, btnText, eventName, varient, eventSchedule, postPicture }: ICommunityEventCard) => {

    const {
        addEventToCalender,
        store: { status }
    } = useEvent(null)

    const navigate = useNavigate()
    const SelectEventDirection = () => {
        if (btnText === "Join") {
            navigate(`/event-detail/${_id}`)
        } else if (btnText === "View Details") {
            navigate(`/event-detail/${_id}`)
        }else if(btnText === "Add to Calender"){
            addEventToCalender(_id)
        } 
        else {
            toast.error("You can't join this event")
        }
    }
    return (
        <>
            <Row className={`${Styles.eventContentWrapper} ${Styles[varient]} ${Styles[size]}`} >
                <Col md={6} className={Styles.eventContent}>
                    <p>LIVE - <span> {postOwner} </span></p>
                    <h4 className='text-capitalize'> {eventName}</h4>
                    <p>{eventSchedule}</p>
                </Col>
                <Col md={6} className={`${Styles.eventContent}  d-flex justify-content-end`}>
                    <div>
                        <RenderAvatar
                        image={postPicture}
                        name={eventName}
                        varaint="round"
                        size="large"
                         />
                    </div>
                </Col>
                {
                    btnText ?
                        <div className={Styles.joinSpace}>
                            <Button onClick={SelectEventDirection} label={btnText} variant='' isLoading={status === "pending" ? true : false} />
                        </div>
                        : ''
                }
            </Row>
        </>
    )
}

export default CommunityEventCard