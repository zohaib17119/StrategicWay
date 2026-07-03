import Card from 'react-bootstrap/Card';
import Button from 'src/components/common/Button'
import global from 'src/global.module.scss';
import Styles from './styles.module.scss';

interface IRewardSingleCardProps {
  imageSrc: string;
  cardTitle: string;
  buttonLabel: string;
  onRedeem: () => void
}

const RewardSingleCard = ({ imageSrc, cardTitle, buttonLabel, onRedeem }: IRewardSingleCardProps) => {

  return (
    <>
      <Card className={`${global.cardboxshadowqa} ${Styles.RewardSingleCard}`}>
        <div className={Styles.cardImg}>
          <Card.Img variant="top" src={imageSrc} alt="Reward Card" />
        </div>
        <Card.Body className={Styles.cardBody}>
          <Card.Title className={Styles.cardHeading}>{cardTitle}</Card.Title>
          <Button
            label={buttonLabel}
            color="primary"
            size="medium"
            onClick={onRedeem}
          />
        </Card.Body>
      </Card>
    </>

  );
}

export default RewardSingleCard;
