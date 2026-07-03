import Styles from "./styles.module.scss";
import { FiGift } from "react-icons/fi";

interface IBalanceCardProps {
  title: string;
  balance: number;
  iconSrc?: string;
  bgcolor?:string; 
  color?:string; 
}

const BalanceCard = ({ title, balance, iconSrc,bgcolor,color }:IBalanceCardProps) => {
  return (
    <div className={Styles.balanceBox}>
      <div className={`${Styles.boxHeader}`} style={{ backgroundColor: bgcolor}}>
        <span>
          <FiGift  style={{color: color}} />
        </span>
        <h2 style={{color: color}}>{title}</h2>
      </div>
      <div className={Styles.contentBody}>
        <h3>
          {balance} <span>Points</span>
        </h3>
        <span className={Styles.icon}>
          {iconSrc && 
            <img fetchPriority="high" decoding="async"loading="lazy" src={iconSrc} alt="plus" />
          }
        </span>
      </div>
    </div>
  );
};

export default BalanceCard;
