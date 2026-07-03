import Styles from "./styles.module.scss";

interface IStrategyBagdeCard {
  title?: string;
  value?: string;
}

const StrategyBagdeCard = (data: IStrategyBagdeCard) => {
  return (
    <div className={Styles.mainCard}>
      <div className={Styles.mainCardTitle}>{data.title}</div>
      <div className={Styles.mainCardHead}>{data.value}</div>
    </div>
  );
};

export default StrategyBagdeCard;