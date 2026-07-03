import Styles from "./styles.module.scss";
import TooltipCustom from "../common/TooltipCustom";
const InfoIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/infoIcon.png"

interface IPersonaInfoProps {
    detailsInfo: string | any;
    hideExample?: boolean;
}

const PersonaInfo: React.FC<IPersonaInfoProps> = ({ detailsInfo, hideExample = false }) => {

    return (
        <>
            <TooltipCustom
                content={<p
                    style={{ maxWidth: hideExample ? "200px" : "auto" }}
                    className='f15 graphik-reg-i'>{`${hideExample ? '' : 'Ex:'} ${detailsInfo}`}</p>}
                placement="left-start"
                icon={
                    <img
                        src={InfoIcon}
                        alt="Info Icon"
                        className={`${Styles.InfoIconImg}`}
                    />
                }
                customClass={"persona_tooltipBox_position"}
                key="Info-ToolTip"
            />
        </>
    );
};

export default PersonaInfo;
