import Heading from "src/components/common/Heading";
import global from "src/global.module.scss";
import Styles from "./styles.module.scss";



const StaticsCards = ({ index, label, value, colors, handleCardClick }) => {
    return (
        <div className="col-md-6 col-lg-2 col-xl-4">
            <div
                className={`${Styles.hmStatBox} ${global.cardboxshadowqa}`}
                onClick={() => handleCardClick(index)}
                style={{ cursor: 'pointer' }}>
                <Heading
                    label={value}
                    variant="heading3"
                    customClasses='p-0'
                    style={{ color: colors }}
                />
                <Heading
                    label={label}
                    variant="heading5"
                    customClasses='p-0'
                    style={{ color: colors }}
                />
            </div>
        </div>
    )
}

export default StaticsCards