import Toast from 'react-bootstrap/Toast';
import Styles from './styles.module.scss'

interface IBootstrapToast {
    show: boolean
    setShow: (param: boolean) => void
    body: any
    delayTime?: 3000
    autohide?: boolean
}

function BootstrapToast({ show, setShow, autohide = false, ...props }: IBootstrapToast) {

    return (
        <Toast
            onClose={() => setShow(false)}
            show={show}
            delay={props?.delayTime}
            autohide={autohide}
            className={Styles.toastMain}
        >
            <Toast.Header>
                <span className='c-secondary'>{props?.body}</span>
            </Toast.Header>
            {/* <Toast.Body>{props?.body}</Toast.Body> */}
        </Toast>
    );
}

export default BootstrapToast;