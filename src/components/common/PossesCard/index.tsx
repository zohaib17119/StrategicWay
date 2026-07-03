/* eslint-disable @typescript-eslint/no-explicit-any */
import Styles from "./styles.module.scss";

function PossesCard({ image, position, title, description, id, checked, selectPossess}: any) {
  const cardStyle = position === 'bottom' ? { bottom: '0' } : { top: '0' };
  return (
    <div className={`${checked ? Styles.PossessCardMainWrapperChecked : Styles.PossessCardMainWrapper}`}>
      <div className={Styles.ModuleImageMain}>
        <img fetchPriority="high" decoding="async"src={image} alt="" />
        <div className={Styles.ModuleName} style={cardStyle}>{title}</div>
        <div className={Styles.ModuleDescription} style={cardStyle}>{description}</div>
        <div className={Styles.CheckBox}>
          <input
            type="checkbox"
            id={id}
            checked={checked}
            className={Styles.CheckBoxInput}
            onChange={(e) => selectPossess(e, id)}
          />
          <label htmlFor={id}></label>
        </div>
      </div>
    </div >
  );
}

export default PossesCard;
