import { Modal, Row, Col } from "react-bootstrap";
import Heading from "src/components/common/Heading";
import Styles from "./styles.module.scss";
import { useSeqeunce } from 'src/hooks/form/useSeqeunce'
import { useNavigate } from "react-router-dom";
import { ImCross } from "react-icons/im";
import EngagementSequenceCardForModal from "src/components/EngagementSequenceCardForModal";
import { toast } from "react-toastify";
import { useCrm } from "src/hooks/form/useCrm";
import Button from 'src/components/common/Button'

const CreateSequenceModal = ({ show, onHide, ContactListToAddInSequence, selectedListId }) => {
    const navigate = useNavigate()

    const { sequences, refetchList, isFetching } = useSeqeunce({ listParams: { status: "" } })
    const { updateSelectedSequenceForCRMList } = useCrm(null)

    const HandleSubmit = async (id) => {
        const SelectedSequenceDetail = sequences?.find((el) => el?._id === id);
        const contactIds = ContactListToAddInSequence.map(contact => contact?.apolloId || contact?._id);
        const alreadyExists = SelectedSequenceDetail?.contacts?.some((el) =>
            contactIds.includes(el?.contact?._id || el?.contact?.apolloId)
        );
        if (alreadyExists) {
            toast.error("One or more contacts already exist in the selected sequence");
        } else {
            const body = {
                sequenceId: SelectedSequenceDetail?._id,
                listId: selectedListId
            }
            await updateSelectedSequenceForCRMList(body, `/sequence`)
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