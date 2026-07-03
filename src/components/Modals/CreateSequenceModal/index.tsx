import { Modal, Row, Col } from "react-bootstrap";
import Heading from "src/components/common/Heading";
import Styles from "./styles.module.scss";
import { useSeqeunce } from 'src/hooks/form/useSeqeunce'
import { useNavigate } from "react-router-dom";
import { ImCross } from "react-icons/im";
import EngagementSequenceCardForModal from "src/components/EngagementSequenceCardForModal";
import { toast } from "react-toastify";
import Button from 'src/components/common/Button'

const CreateSequenceModal = ({ show, onHide, NewContactForAddInSequence }) => {
    const navigate = useNavigate()

    const { sequences, updateSequence, refetchList, isFetching } = useSeqeunce({ listParams: { status: "" } })

    const HandleSubmit = async (id) => {
        const SelectedSequenceDetail = sequences?.find((el) => el?._id === id)
        const checkforAlreadyExist = SelectedSequenceDetail?.contacts?.find((el) => el?.contact?.apolloId === NewContactForAddInSequence?.id || el?.contact?.apolloId === NewContactForAddInSequence?.apolloId && NewContactForAddInSequence?.apolloId !== null && el?.contact?.apolloId !== null)
        if (checkforAlreadyExist) {
            toast.error("Already Exist In Selected Sequence");
        } else {
            const body = {
                newContacts: [
                    {
                        name: NewContactForAddInSequence?.name,
                        email: NewContactForAddInSequence?.email,
                        source: "APOLLO",
                        apolloId: NewContactForAddInSequence?.id || NewContactForAddInSequence?.apolloId,
                        linkedinUrl: NewContactForAddInSequence?.linkedin_url || NewContactForAddInSequence?.linkedinUrl,
                        jobTitle: NewContactForAddInSequence?.headline || NewContactForAddInSequence?.jobTitle,
                        profilePicUrl: NewContactForAddInSequence?.photo_url || NewContactForAddInSequence?.profilePicUrl,
                        phoneNumber: NewContactForAddInSequence?.phoneNumber,
                        location: {
                            state: NewContactForAddInSequence?.state || NewContactForAddInSequence?.location?.state || "NA",
                            city: NewContactForAddInSequence?.city || NewContactForAddInSequence?.location?.city || "NA",
                            country: NewContactForAddInSequence?.country || NewContactForAddInSequence?.location?.country || "NA"
                        },
                        organization: {
                            apolloId: NewContactForAddInSequence?.organization?.id || NewContactForAddInSequence?.organization?.apolloId,
                            name: NewContactForAddInSequence?.organization?.name,
                            linkedinUrl: NewContactForAddInSequence?.organization?.linkedin_url || NewContactForAddInSequence?.organization?.linkedinUrl,
                            phoneNumber: parseInt(
                                NewContactForAddInSequence?.organization?.sanitized_phone ||
                                NewContactForAddInSequence?.organization?.phoneNumber
                            ) || 0
                        }
                    },
                ]
            }
            // @ts-ignore
            await updateSequence(body, id)
            refetchList()
            onHide()
        }
    }

    return (
        <Modal
            show={show}
            onHide={() => onHide()}
            aria-labelledby="contained-modal-title-vcenter"
            centered
            dialogClassName={Styles.AddGoalModal}
            contentClassName={Styles.AddGoalModalBody}
            scrollable
            size="lg"
        >
            <Row className="p-0 m-0">
                <Col className="p-0 m-0 d-flex justify-content-between">
                    <Heading label={`Choose a Sequence`} variant="heading1" customClasses="f28 graphik-medium" />
                    <ImCross className="cursor-pointer" size={15} onClick={() => onHide()} />
                </Col>
            </Row>
            <Row className="p-0 m-0 mb-5">
                <div className={Styles.SequenceCardMainWrapper}>
                    {isFetching ? <div className={Styles.NotFound}>Loading...</div> : sequences && sequences?.length > 0 ? sequences?.map((el) => {
                        return (
                            <EngagementSequenceCardForModal
                                id={el?._id}
                                key={el?._id}
                                sequenceName={el?.name}
                                sequenceDescription={el?.contacts?.map((el) => el?.contact?.organization?.name)}
                                createdAt={el?.createdAt}
                                status={el?.status}
                                contacts={el?.contacts}
                                HandleSubmit={HandleSubmit}
                                {...el}
                            />
                        )
                    }) : <div className={Styles.NotFound}>No Sequence Found...</div>}
                </div>
            </Row>
            <Row className="p-0 m-0">
                <Col className={`${Styles.ActionButtonWrapper}`}>
                    <Button
                        label="Create New Sequence"
                        onClick={() => {
                            onHide()
                            navigate("/sequence/create-sequence")
                        }}
                        variant="filled"
                        color="primary"
                    />
                </Col>
            </Row>
        </Modal>
    )
}

export default CreateSequenceModal