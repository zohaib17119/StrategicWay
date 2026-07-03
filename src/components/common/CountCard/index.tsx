/* eslint-disable @typescript-eslint/no-explicit-any */
import Styles from "./styles.module.scss";

interface ICountCard {
  iconVariant?: 'yellowIcon' | 'redIcon' | 'blueIcon' | 'blackIcon' | 'grayIcon'
  icon?: any
  emoji: string
  count: string
  subHeading: string
  customClasses?: string
}
const CountCard = (
  {
    iconVariant = 'yellowIcon',
    customClasses = '',
    ...props
  }: ICountCard
) => {
  return (
    <>
      <div className={Styles.CountCardMainWrapper}>
        <div className={Styles.CountCardMain}>
          <div>
            <img fetchPriority="high" decoding="async"src={props.emoji} alt="" />
          </div>
          <div>
            <h2 className="countfs graphik-semibold text-left"> {props.count} </h2>
            <p className="titlefs graphik-reg text-left"> {props.subHeading} </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default CountCard;
