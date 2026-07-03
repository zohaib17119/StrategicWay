/* eslint-disable @typescript-eslint/no-explicit-any */
import Modal from 'react-bootstrap/Modal';
import Styles from './styles.module.scss'
import BCSForm from 'src/components/BCSForm';

function BrnadCultureModal(props: any) {
  return (
    <Modal
      {...props}
      aria-labelledby="contained-modal-title-vcenter"
      centered
      dialogClassName={Styles.AddGoalModal}
      contentClassName={Styles.AddGoalModalBody}
      scrollable
      size="lg"
    >
      <BCSForm onHide={props?.onHide}  facing={props.facing} />
    </Modal>
  )
}
export default BrnadCultureModal