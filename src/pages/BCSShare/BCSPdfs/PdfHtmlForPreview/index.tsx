import { useSelector } from 'react-redux';
import Heading from 'src/components/common/Heading';
import { useBusiness } from 'src/hooks/form/useBusiness';
import { RootState } from 'src/store';
import Styles from "./styles.module.scss";
import EmployerBrandAuditPdf from "../EmployerBrandAuditPdf";
import PossessCampaignsPdf from "../PossessCampaignsPdf";
import PositionGoalsPdf from "../PositionGoalsPdf";
import { useSearchParams } from 'react-router-dom';
import BrandAuditPdf from '../BrandAuditPdf';
import "./styles.css"

const PdfHtmlForPreview = ({ refForConvertAndDownload }) => {
    const [param, setParam] = useSearchParams()
    let facing = param.get("facing") || "EMPLOYEE"
    const { store: { business } } = useBusiness(null)
    const { publicCategories } = useSelector((state: RootState) => state.category);
    return (
        <>
            <div ref={refForConvertAndDownload} className={`${Styles.brandCultureModalBox} timeline `}>
                {business?.logo ? <img fetchPriority="high" decoding="async"src={business?.logo} alt="Logo" className={Styles.brandLogo} /> : null}
                <Heading label="Brand Culture Strategy" variant="heading1" />
                <br />
                <div className={`${Styles.headingCirclPoint} ${Styles.filledCircle} `}>
                    <div className={`timeline-point-plan `}>
                        <img fetchPriority="high" decoding="async"src={publicCategories[0]?.icon} alt={publicCategories[0]?.title} />
                    </div>
                    <Heading label={publicCategories[0]?.title} variant="heading3" />
                </div>

                {publicCategories[0]?.subCategories?.map((sub_category: any, index: number) => {
                    if (sub_category?.questions?.type === "BRAND_LOGO") return
                    if (sub_category?.questions?.type === "BRAND_AUDIT") return
                    if (sub_category?.questions?.type === "CUSTOMER_BRAND_AUDIT") {
                        return (
                            <>
                                <div id={sub_category?._id} className={Styles.headingCirclPoint} key={sub_category?._id}>
                                    <Heading label={sub_category?.title} variant="heading4" />
                                    <BrandAuditPdf key={sub_category?._id} answer={sub_category?.questions?.answers?.answer} />
                                </div>
                            </>
                        )

                    } else {
                        return (
                            <div id={sub_category?._id} className={Styles.headingCirclPoint} key={sub_category?._id}>
                                <Heading label={sub_category?.title} variant="heading4" />
                                {Array.isArray(sub_category?.questions?.answers?.answer) ? sub_category?.questions?.answers?.answer?.map((ans, index) => {
                                    return <p key={index}>{ans?.title}</p>
                                }) : <p>{sub_category?.questions?.answers?.answer}</p>}
                            </div>
                        );
                    }
                })}

                {facing === "EMPLOYEE" ? publicCategories[0]?.subCategories?.map((sub_category: any, index: number) => {
                    if (sub_category?.questions?.type === "BRAND_AUDIT") {
                        const answers = sub_category.questions?.answers?.answer || [];
                        return (
                            <>
                                <div id={sub_category?._id} className={Styles.headingCirclPoint} key={sub_category?._id}>
                                    <Heading label={sub_category?.title} variant="heading4" />
                                    <EmployerBrandAuditPdf key={sub_category._id} answer={answers} />
                                </div>
                            </>
                        )
                    }
                }) : null}

                <div className={`${Styles.headingCirclPoint} ${Styles.filledCircle}`}>
                    <div className={`timeline-point-position`}>
                        <img fetchPriority="high" decoding="async"src={publicCategories[1]?.icon} alt={publicCategories[1]?.title} />
                    </div>
                    <Heading label="Position" variant="heading3" />
                </div>

                <div className={`${Styles.headingCirclPoint} ${Styles.yellow}`}>
                    <Heading label="Goals" variant="heading4" />
                    <PositionGoalsPdf subCategories={publicCategories[1]?.subCategories || []} />
                </div>

                <div className={`${Styles.headingCirclPoint} ${Styles.filledCircle}`}>
                    <div className={`timeline-point-posses`}>
                        <img fetchPriority="high" decoding="async"src={publicCategories[2]?.icon} alt={publicCategories[2]?.title} />
                    </div>
                    <Heading label="Possess" variant="heading3" />
                    <PossessCampaignsPdf possesCardOnPdfPage={true} subCategories={publicCategories[2]?.subCategories || []} />
                </div>
            </div>
        </>
    )
}

export default PdfHtmlForPreview