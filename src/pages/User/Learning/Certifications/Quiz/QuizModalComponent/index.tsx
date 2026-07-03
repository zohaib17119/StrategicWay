import { BsCheckCircle } from 'react-icons/bs';
import Styles from './styles.module.scss'
import { FaTimesCircle } from 'react-icons/fa';
import Heading from 'src/components/common/Heading'
import Button from "src/components/common/Button";

interface IQuizModal {
    score?: number,
    setShow: (param: boolean) => void,
    onSubmit?: () => void,
}

const QuizModalComponent = ({ score, setShow, onSubmit }: IQuizModal) => {

    return (
        <div>
            {score >= 50 ?
                <div>
                    <div className={`text-center c-primary ${Styles.iconModal}`}>
                        <BsCheckCircle />
                    </div>
                    <Heading label='Congratulations!' variant='heading2' customClasses='text-center' />
                    <Heading label={'You have Passed the Quiz'} variant='heading4' customClasses='text-center' />
                    <p className='text-center f16 graphik-reg-i' >Proceed to Certificate </p>
                </div>
                :
                <div>
                    <div className={`text-center c-primary ${Styles.iconModal}`}>
                        <FaTimesCircle />
                    </div>
                    <Heading label='Sorry!' variant='heading2' customClasses='text-center' />
                    <Heading label={'You have Failed the Quiz'} variant='heading4' customClasses='text-center' />
                    <p className='text-center f16 graphik-reg-i' >Better luck next time !</p>
                </div>
            }
            <Button label='Continue' onClick={() => onSubmit()} variant='secondary' size='large' customClasses='mt-3' />
        </div>
    )
}

export default QuizModalComponent
