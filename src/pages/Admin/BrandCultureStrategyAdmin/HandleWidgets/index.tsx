import AdminGoalsWidget from 'src/components/Widgets/AdminWidgets/AdminGoalsWidget'
import CustomerBrandAuditWidget from 'src/components/Widgets/AdminWidgets/CustomerBrandAuditWidget'
import CustomerPersonaWidget from 'src/components/Widgets/AdminWidgets/CustomerPersonaWidget'
import EmployeeBrandAuditWidget from 'src/components/Widgets/AdminWidgets/EmployeeBrandAuditWidget'
import PossessWidget from 'src/components/Widgets/PossessWidget'
import QuestionAnsBox from 'src/components/Widgets/QuestionAnsBox'
import CareerPathwayWidget from 'src/components/Widgets/UserWidgets/CareerPathwayWidget'
import CultureGroupWidget from 'src/components/Widgets/UserWidgets/CultureGroupWidget'
import LifeExperienceWidget from 'src/components/Widgets/UserWidgets/LifeExperienceWidget'
import SkillsWidget from 'src/components/Widgets/UserWidgets/SkillsWidget'
import UserGoalsWidget from 'src/components/Widgets/UserWidgets/UserGoalsWidget'
import types from 'src/constants/BcsQuestionTypes'
import { Element } from "react-scroll";
import MyersBriggsPersonalityType from 'src/components/Widgets/UserWidgets/MyersBriggsPersonalityType'
import ExtraCurricularActivites from 'src/components/Widgets/UserWidgets/ExtraCurricularActivites'
import AcademicInterests from 'src/components/Widgets/UserWidgets/AcademicInterests'

const HandleWidget = ({ question }) => {
    switch (question.type) {
        // case types.BRAND_LOGO:
        case types.TEXT:
            return <Element name={question?.subcategory?.title} key={question?.subcategory?._id}>
                <QuestionAnsBox {...question} />
            </Element>
        case types.BRAND_AUDIT:
            return <Element name={question?.subcategory?.title} key={question?.subcategory?._id}>
                <EmployeeBrandAuditWidget {...question} />
            </Element>
        case types.CUSTOMER_BRAND_AUDIT:
            return <Element name={question?.subcategory?.title} key={question?.subcategory?._id}>
                <CustomerBrandAuditWidget {...question} />
            </Element>
        case types.POSITION_GOALS:
            return <Element name={question?.subcategory?.title} key={question?.subcategory?._id}>
                <AdminGoalsWidget {...question} />
            </Element>
        case types.POSSES_CARDS:
            return <Element name={question?.subcategory?.title} key={question?.subcategory?._id}>
                <PossessWidget {...question} />
            </Element>
        case types.BUYER_PERSONA:
            return <Element name={question?.subcategory?.title} key={question?.subcategory?._id}>
                <CustomerPersonaWidget {...question} />
            </Element>
        //personal culture widgets
        case types.WORK_SKILLS:
            return <Element name={question?.subcategory?.title} key={question?.subcategory?._id}>
                <SkillsWidget {...question} />
            </Element>
        case types.WORK_GOALS:
            return <Element name={question?.subcategory?.title} key={question?.subcategory?._id}>
                <UserGoalsWidget {...question} />
            </Element>
        case types.CULTURE_GROUPS:
            return <Element name={question?.subcategory?.title} key={question?.subcategory?._id}>
                <CultureGroupWidget {...question} />
            </Element>
        case types.LIFE_EXPERIENCES:
            return <Element name={question?.subcategory?.title} key={question?.subcategory?._id}>
                <LifeExperienceWidget {...question} />
            </Element>
        case types.CAREER_PATHWAY:
            return <Element name={question?.subcategory?.title} key={question?.subcategory?._id}>
                <CareerPathwayWidget {...question} />
            </Element>
        case types.MYERS_BRIGG:
            return <Element name={question?.subcategory?.title} key={question?.subcategory?._id}>
                <MyersBriggsPersonalityType {...question} />
            </Element>
        case types.EXTRACULLICULAR_ACTIVITIES:
            return <Element name={question?.subcategory?.title} key={question?.subcategory?._id}>
                <ExtraCurricularActivites {...question} />
            </Element>
        case types.ACADEMIC_INTERESTS:
            return <Element name={question?.subcategory?.title} key={question?.subcategory?._id}>
                <AcademicInterests {...question} />
            </Element>
        default:
            break;
    }
}

export default HandleWidget