import FinisherComponent from 'src/components/FinisherComponent'
import { useNavigate } from 'react-router-dom'
import { FaCheckCircle } from 'react-icons/fa';
const doneImg = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/done.png'

const SurveyEndPage = () => {
    const navigate = useNavigate();
    return (
        <div>
            <FinisherComponent
                image={doneImg}
                heading='All Done!'
                description='Survey Submitted Successfully!'
                buttonText='Done'
                button_icon={<FaCheckCircle />}
                buttonAction={() => navigate('/surveys')}
            />
        </div>
    )
}

export default SurveyEndPage