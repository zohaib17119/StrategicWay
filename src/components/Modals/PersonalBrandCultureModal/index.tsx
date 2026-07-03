/* eslint-disable @typescript-eslint/no-explicit-any */
import Modal from 'react-bootstrap/Modal';
import Styles from './styles.module.scss'
import PBCSForm from 'src/components/PBCSForm';

function PersonalBrandCultureModal(props: any) {
  return (
    <div className='modal'>
      <div className={`${Styles.modalMain} 'brandculture-modal`}>
        <Modal
          {...props}
          size="lg"
          dialogClassName="modal-1100px"
          aria-labelledby="contained-modal-title-vcenter"
          centered
        >
          <Modal.Body >
            <PBCSForm onHide={props?.onHide} loading={props.pdfLoading} />
          </Modal.Body>
        </Modal>
      </div>
    </div>
  )
}
export default PersonalBrandCultureModal