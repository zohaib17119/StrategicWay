import Styles from "../../styles.module.scss";
import { BsExclamationCircle } from 'react-icons/bs';
import Button from 'src/components/common/Button';
const YellowTagline = () => {
    return (
        <>
            <div className={`${Styles.yellowBox}`}>
                <div className="d-flex gap-2 align-items-center">
                    <div className={`${Styles.yellowBoxIcon}`}><BsExclamationCircle /></div>
                    <div className={`${Styles.yellowBoxText}`}> <span>20 discrepancies</span> detected</div>
                </div>
                <Button label="View" variant="rounded" />

            </div>
        </>
    )
}

export default YellowTagline
