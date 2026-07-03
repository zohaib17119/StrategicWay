import Modal from 'react-bootstrap/Modal';
import './style.css'
interface ICommonModal {
    show: boolean,
    setShow: (param: boolean) => void,
    Component: any,
    header?: string,
    backdrop?: boolean | "static",
    fullScreen?: true | string,
    customClasses?: string
}

function ChatFullScreenModal({ show, setShow, Component, header, backdrop = true, }: ICommonModal) {
    return (
        <Modal
            show={show}
            onHide={() => setShow(false)}
            backdrop={backdrop}
            aria-labelledby="contained-modal-title-vcenter"
            centered
            fullscreen
            className='FullScreenModal'
        >
            {header ?
                <Modal.Header closeButton>
                    <Modal.Title id="contained-modal-title-vcenter">{header}</Modal.Title>
                </Modal.Header>
                : null}

            <Modal.Body>
                {Component}
            </Modal.Body>

        </Modal>
    )
}

export default ChatFullScreenModal
