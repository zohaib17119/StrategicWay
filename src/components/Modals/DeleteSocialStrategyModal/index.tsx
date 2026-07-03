import Styles from './styles.module.scss'
import { Modal } from 'react-bootstrap';
const delImg = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/deleteModalIcon.png'
import Button from 'src/components/common/Button'
import { useSocialStrategy } from "src/hooks/form/useSocialStrategy";

function DeleteSocialStrategyModal({ show, onHide, SelectedSocialCampaign, setSelectedSocialCampaign, refetch }) {
  const { deleteSocialStrategyCampaign, store: { status } } = useSocialStrategy(null);

  const handleDelete = async () => {
    if (!SelectedSocialCampaign?._id) return
    await deleteSocialStrategyCampaign(SelectedSocialCampaign?._id)
    setSelectedSocialCampaign(null)
    onHide()
    refetch()
  }

  return (
    <>
      <Modal
        show={show}
        onHide={() => {
          onHide()
          setSelectedSocialCampaign(null)
        }}
        aria-labelledby="contained-modal-title-vcenter"
        centered
        dialogClassName={Styles.Modal}
        contentClassName={Styles.ModalMainBody}
        scrollable
        size="lg"

      >
        <Modal.Header className={Styles.ModalHeader} closeButton>
        </Modal.Header>
        <Modal.Body className={Styles.ModalBody}>
          <div className={Styles.ModalIcon}>
            <img fetchPriority="high" decoding="async"loading="lazy" src={delImg} alt="Delete Icon" />
          </div>
          <h1 className={Styles.ConfirmationHeading}>Are you Sure?</h1>
          <h6 className={Styles.ConfirmationMessage}>You are deleting an social campaign with a name of "{SelectedSocialCampaign?.name}"</h6>
          <h6 className={Styles.ConfirmationWarning}>All data will be deleted and cannot be undone. Do you still want to continue?</h6>
          <div className='d-flex gap-2'>

            <Button
              label={"OK"}
              variant='secondary'
              size='large'
              isLoading={status === "pending" ? true : false}
              disabled={status === "pending" ? true : false}
              onClick={() => handleDelete()}
            />
            <Button label='Cancel'
              onClick={() => {
                onHide()
                setSelectedSocialCampaign(null)
              }}
              variant='outlined'
              color='black'
              size='large' />
          </div>

        </Modal.Body>
      </Modal>
    </>
  )
}

export default DeleteSocialStrategyModal
