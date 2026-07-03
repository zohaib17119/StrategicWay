import Heading from 'src/components/common/Heading';
import { useBusiness } from 'src/hooks/form/useBusiness';
import Styles from "./styles.module.scss";
import EmployerBrandAuditPdf from "../EmployerBrandAuditPdf";
import PossessCampaignsPdf from "../PossessCampaignsPdf";
import PositionGoalsPdf from "../PositionGoalsPdf";
import { useSearchParams } from 'react-router-dom';
import BrandAuditPdf from '../BrandAuditPdf';
import "./styles.css"
import { useGetCategoriesQuery } from 'src/Services/RTK/CategoriesService';
import { useAuth } from 'src/hooks/useAuth';

const PdfHtmlForPreview = ({ refForConvertAndDownload }) => {

    const [param, setParam] = useSearchParams()
    let facing = param.get("facing") || "EMPLOYEE"
    const { store: { business } } = useBusiness(null)
    const { permission } = useAuth()
    const { data: categories = [] } = useGetCategoriesQuery({ isAdmin: !!permission?.BCSAdmin, facing: facing },{ refetchOnMountOrArgChange: false });

    return (
        <>
            <div ref={refForConvertAndDownload} className={`${Styles.brandCultureModalBox} timeline `}>
                {business?.logo ? <img fetchPriority="high" decoding="async"src={business?.logo} alt="Logo" className={Styles.brandLogo} /> : null}
                <Heading label="Brand Culture Strategy" variant="heading5" />
                <br />
                <div className={`${Styles.headingCirclPoint} ${Styles.filledCircle} `}>
                    <div className={`timeline-point-plan `}>
                        <img fetchPriority="high" decoding="async"src={categories[0]?.icon} alt={categories[0]?.title} />
                    </div>
                    <Heading label={categories[0]?.title} variant="heading6" />
                </div>

                {categories[0]?.subCategories?.map((sub_category: any, index: number) => {
                    if (sub_category?.questions?.type === "BRAND_LOGO") return
                    if (sub_category?.questions?.type === "BRAND_AUDIT") return
                    if (sub_category?.questions?.type === "CUSTOMER_BRAND_AUDIT") {
                        return (
                            <>
                                <div id={sub_category?._id} className={Styles.headingCirclPoint} key={sub_category?._id}>
                                    <Heading label={sub_category?.title} variant="heading7" />
                                    <BrandAuditPdf key={sub_category?._id} answer={sub_category?.questions?.answers?.answer} />
                                </div>
                            </>
                        )

                    } else {
                        return (
                            <div id={sub_category?._id} className={Styles.headingCirclPoint} key={sub_category?._id}>
                                <Heading label={sub_category?.title} variant="heading7" />
                                {Array.isArray(sub_category?.questions?.answers?.answer) ? sub_category?.questions?.answers?.answer?.map((ans, index) => {
                                    return <p key={index}>{ans?.title}</p>
                                }) : <p>{sub_category?.questions?.answers?.answer}</p>}
                            </div>
                        );
                    }
                })}

                {facing === "EMPLOYEE" ? categories[0]?.subCategories?.map((sub_category: any, index: number) => {
                    if (sub_category?.questions?.type === "BRAND_AUDIT") {
                        const answers = sub_category.questions?.answers?.answer || [];
                        return (
                            <>
                                <div id={sub_category?._id} className={Styles.headingCirclPoint} key={sub_category?._id}>
                                    <Heading label={sub_category?.title} variant="heading7" />
                                    <EmployerBrandAuditPdf key={sub_category._id} answer={answers} />
                                </div>
                            </>
                        )
                    }
                }) : null}

                <div className={`${Styles.headingCirclPoint} ${Styles.filledCircle}`}>
                    <div className={`timeline-point-position`}>
                        <img fetchPriority="high" decoding="async"src={categories[1]?.icon} alt={categories[1]?.title} />
                    </div>
                    <Heading label="Position" variant="heading6" />
                </div>

                <div className={`${Styles.headingCirclPoint} ${Styles.yellow}`}>
                    <Heading label="Goals" variant="heading7" />
                    <PositionGoalsPdf subCategories={categories[1]?.subCategories || []} />
                </div>

                <div className={`${Styles.headingCirclPoint} ${Styles.filledCircle}`}>
                    <div className={`timeline-point-posses`}>
                        <img fetchPriority="high" decoding="async"src={categories[2]?.icon} alt={categories[2]?.title} />
                    </div>
                    <Heading label="Possess" variant="heading6" />
                    <PossessCampaignsPdf possesCardOnPdfPage={true} subCategories={categories[2]?.subCategories || []} />
                </div>
            </div>
        </>
    )
}

export default PdfHtmlForPreview