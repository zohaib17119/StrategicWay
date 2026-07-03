/* eslint-disable @typescript-eslint/no-explicit-any */
import Styles from './styles.module.scss'
import Heading from 'src/components/common/Heading';
import { Col, Modal, Row } from 'react-bootstrap';
import RewardSingleCard from '../RewardSingleCard';
import { GrClose } from 'react-icons/gr';
import RewardsServices from 'src/Services/rewards.service';
import { toast } from 'react-toastify';
import { useTransaction } from 'src/hooks/form/useTransaction';
import { useAuth } from 'src/hooks/useAuth';

interface IRedeemPopup {
    show: boolean
    setShow: (param: boolean) => void
    points: number
    cardImage: string
    value: string,
    utid: string
}

const RedeemPopup = ({ show, setShow, cardImage, points, value, utid }: IRedeemPopup) => {
     const { permission } = useAuth();
 
    const { store: { rewards } } = useTransaction()

    const onRedeem = async () => {
        if ((permission["rewardsAdmin"] ?
            rewards?.points :
            rewards?.pointsToReedem) < Number(value.split(" ")[0])) {
            toast.error('Points Not Enough!')
            return
        }
        await RewardsServices.redeemReward(utid, Number(value.split(" ")[0]))
        toast.success('Please Check Your Mail For Reward')
        setShow(false)
    }

    return (
        <>
            <Modal
                show={show}
                onHide={() => setShow(false)}
                dialogClassName={`${Styles.width_950}`}
                aria-labelledby="contained-modal-title-vcenter"
                contentClassName={`${Styles.modalContent}`}
                centered
            >
                <Modal.Body>
                    <Row>
                        <Col md={11}>
                            <div className={Styles.chatSearch}>
                                <Heading label='Redeem Points' />
                            </div>
                        </Col>
                        <Col md={1}>
                            <div className='text-right closeIcon py-1 c-secondary f24 cursor-pointer'>
                                <GrClose onClick={() => setShow(false)} />
                            </div>
                        </Col>
                    </Row>
                    <div className={Styles.redeemModalMain}>
                        <p className={`f20 my-3 ${Styles.balance} `}>Balance: <span > {permission["rewardsAdmin"] ?
                            rewards?.points :
                            rewards?.pointsToReedem} pts</span></p>
                        <RewardSingleCard
                            onRedeem={onRedeem}
                            imageSrc={cardImage}
                            cardTitle={`${value}`}
                            buttonLabel="Redeem Points"
                        />
                        <p className='f16 graphik-reg text-center mt-4'>Conversion Rate : 1$ = 100 pts</p>
                        <p className='f16 graphik-reg text-center mt-4'>After redemption, you can find your item in</p>
                        <p className='f16 graphik-reg text-center'><span className={Styles.primary}> Email</span></p>
                    </div>
                </Modal.Body>
            </Modal>
        </>
    )
}

export default RedeemPopup;
