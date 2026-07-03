import { lazy } from 'react'
import Modal from 'react-bootstrap/Modal';
import Styles from './styles.module.scss'
import Heading from 'src/components/common/Heading';


function GraphModal({ show, setShow, Graph, name }: { show: boolean, setShow: (param: boolean) => void, Graph: any, name?: string }) {

  return (
    <>
      <Modal
        show={show}
        onHide={() => setShow(false)}
        dialogClassName={`scorecard-graph-modal ${Styles.GraphModal}`}
        aria-labelledby="contained-modal-title-vcenter"
        centered
       size="xl"
      >
        <Modal.Body>
          <div className=" d-flex justify-content-center align-items-center   my-4" >
            <Heading label={name} variant="heading3" />
          </div>
          {Graph}
        </Modal.Body>

      </Modal>
    </>
  )
}

export default GraphModal
