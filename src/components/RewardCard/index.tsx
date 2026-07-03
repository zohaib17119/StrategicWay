import { useState } from "react";
import Card from 'react-bootstrap/Card';
import Button from 'src/components/common/Button'
import global from 'src/global.module.scss';
import Styles from './styles.module.scss';
import RedeemPopup from "../RedeemPopup";

interface IRewardCardProps {
  imageSrc: string;
  cardTitle: string;
  buttonLabel: string;
  points: number,
  utid: string,
  cardName: string
}

const RewardCard = ({ imageSrc, cardTitle, buttonLabel, points, utid, cardName }: IRewardCardProps) => {

  const truncatedCardName = cardName.length > 20 ? `${cardName.slice(0, 20)}...` : cardName;

  const [ShowRedeemPopup, setRedeemPopup] = useState(false)

  const handleRedeemPopupClick = () => {
    setRedeemPopup(!ShowRedeemPopup);

  };

  return (
    <>
      <Card className={`${global.cardboxshadowqa} ${Styles.RewardCard}`}>
        <div className={Styles.cardImg}>
          <Card.Img variant="top" src={imageSrc} alt="Reward Card" />
        </div>
        <Card.Body className={Styles.cardBody}>
          <Card.Text className={Styles.cardHeading}>{truncatedCardName}</Card.Text>
          <Card.Text className={Styles.card}>{cardTitle}</Card.Text>
          <Button
            label={buttonLabel}
            color="primary"
            size="medium"
            onClick={handleRedeemPopupClick}
          />
        </Card.Body>
      </Card>

      <RedeemPopup
        utid={utid}
        cardImage={imageSrc}
        points={points}
        show={ShowRedeemPopup}
        value={cardTitle}
        setShow={setRedeemPopup}
      />
    </>

  );
}

export default RewardCard;
