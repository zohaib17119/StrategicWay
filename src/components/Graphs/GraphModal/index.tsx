import Modal from 'react-bootstrap/Modal';
import { useAppSelector } from 'src/store';
import Heading from 'src/components/common/Heading';

function GraphModal({ show, setShow, Graph }: { show: boolean, setShow: (param: boolean) => void, Graph: any }) {

  const scorecard = useAppSelector((state) => state.auth.scorecard);


  return (
    <>
      <Modal
        show={show}
        onHide={() => setShow(false)}
        dialogClassName="scorecard-graph-modal"
        aria-labelledby="contained-modal-title-vcenter"
        centered
      >
        <Modal.Body>
          <div className="dflexCenter justify-content-between py-2">
            <Heading label='Overview' variant="heading2" />
            <span className="f14">{scorecard?.total} <span className="f12 c-gray">employees</span></span>
          </div>
          {Graph}
        </Modal.Body>

      </Modal>
    </>
  )
}

export default GraphModal
