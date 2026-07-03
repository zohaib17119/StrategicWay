/* eslint-disable @typescript-eslint/no-explicit-any */
import Styles from "./styles.module.scss";

function PossesCardShareModal({ image, position, title, description, id, selectPossess, }: any) {
  const cardStyle = position === 'bottom' ? { bottom: '0' } : { top: '0' };
  return (
    <div className={`${Styles.PossessCardMainWrapper}`}>
      <div className={Styles.ModuleImageMain}>
        <img fetchPriority="high" decoding="async"src={image} alt="" />
        <div className={Styles.ModuleName} style={cardStyle}>{title}</div>
      </div>
    </div >
  );
}

export default PossesCardShareModal;
