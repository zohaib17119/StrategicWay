import { Col, Row } from 'react-bootstrap'
import Skeleton from 'react-loading-skeleton'

// Styles
import Styles from './style.module.scss'

interface IPerformanceReviewNotifier{
  reviewText?:string;
  btnText?:string;
  onClick?: () => void;
  isLoading?: boolean;
}

export const PerformanceReviewNotifier = ({reviewText , btnText, onClick, isLoading}:IPerformanceReviewNotifier) => {
  return (
    <Row className='m-0 p-0'>
      <Col className='m-0 p-0'>
        <section className={`${Styles.assessment_notification}`}>
          <div className={`${Styles.assessment_notification_msg}`}>
            {isLoading ? (
              <Skeleton height={16} width="65%" />
            ) : reviewText ? (
              <span> {reviewText} </span>
            ) : (
              <>
                <span>Jenny Lee</span> and <span>1 other employee</span> filled
                out their self-assessments!
              </>
            )}
          </div>

          {isLoading ? (
            <Skeleton height={36} width={220} style={{ borderRadius: 999 }} />
          ) : (
            <button
              type="button"
              className={`${Styles.assessment_notification_btn}`}
              onClick={onClick}
              disabled={!onClick}
            >
              {btnText ? btnText : "Schedule Performance Review"}
            </button>
          )}
        </section>
      </Col>
    </Row>
  );
}
