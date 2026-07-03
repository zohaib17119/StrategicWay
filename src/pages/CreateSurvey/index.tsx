import { useState, useEffect } from "react";
import { Col, Row } from "react-bootstrap";
import SurveyCreatorWidget from "src/components/Survey/SurveyCreator/SurveyCreator";
import { json } from "src/constants/survey";
import { useSurveyTemplate } from "src/hooks/form/useSurveyTemplate";
import { roles } from "src/constants/roles";
import Can from "src/components/Can"
import SelectCustom from "src/components/common/Form/SelectCustom";
import { useSurveyCategory } from "src/hooks/form/useSurveyCategory";
import { ISurveyCategory } from "src/types/survey";
import { useNavigate, useParams } from "react-router-dom";
import { isSuccessResponse } from "src/constants/apiResponses";
import ScrollableComponnet from "src/components/ScrollableComponnet";
import { useDispatch } from "react-redux";
import { AppDispatch } from "src/store";
import { handleEmptyTemplate } from "src/store/apps/surveytemplate";
import Heading from "src/components/common/Heading";
import { useAuth } from "src/hooks/useAuth";

interface templateCategory extends ISurveyCategory {
  label: string
}

function Surveys() {
  const {
    addSurveyTemplate,
    getSurveyTemplateById,
    updateSurveyTemplate,
    // @ts-ignore
    store: { surveytemplate },
  } = useSurveyTemplate();
  const {
    getSurveyCategoryWithTemplates
  } = useSurveyCategory();

  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch<AppDispatch>()
  const { permission } = useAuth();
  const { getSurveyCategory, addSurveyCategory, store: { surveycategories } } = useSurveyCategory()

  const [completedSurvey, setCompletedSurvey] = useState(null);
  const [templateCategory, setTemplateCategory] = useState<templateCategory>(null);
  const [surveyJson, setSurveyJson] = useState(null);

  useEffect(() => {
    getSurveyCategory()
  }, [])

  useEffect(() => {
    if (completedSurvey && !id) {
      addSurveyTemplate({
        survey: JSON.stringify(completedSurvey),
        title: completedSurvey.title,
        description: completedSurvey.description,
        surveyCategoryId: templateCategory._id
      }).then(({ payload }: any) => {
        if (isSuccessResponse(payload)) {
          getSurveyCategoryWithTemplates()
        }
      });
    }

    if (completedSurvey && id) {
      updateSurveyTemplate(id, {
        survey: JSON.stringify(completedSurvey),
        title: completedSurvey.title,
        description: completedSurvey.description,
        // @ts-ignore
        surveyCategoryId: surveytemplate?.surveyCategoryId?._id
      }).then(({ payload }: any) => {
        if (isSuccessResponse(payload)) {
          getSurveyCategoryWithTemplates()
          navigate("/surveys")
        }
      });
    }
  }, [completedSurvey]);

  const onBackToSetting = () => {
    navigate("/surveys")
  }

  useEffect(() => {
    if (!id) return
    getSurveyTemplateById(id)
  }, [id]);

  useEffect(() => {
    if (!surveytemplate?.survey) return
    setSurveyJson(JSON.parse(surveytemplate?.survey))
    setTemplateCategory(typeof surveytemplate?.surveyCategoryId === "object" && { ...surveytemplate?.surveyCategoryId, label: surveytemplate?.surveyCategoryId.name })
  }, [surveytemplate?.survey])

  useEffect(() => {
    return () => {
      dispatch(handleEmptyTemplate({}))
    }
  }, [])

  return (
    <Row>
      <Row className="d-flex align-items-center mb-2">
        <Col md={12} className="d-flex align-items-center">
          <Can allowedRoles={[roles.ADMIN]}>
            {/* <span className='f24 arrow-icon cursor-pointer' onClick={onBackToSetting} >
              <HiOutlineChevronLeft />
            </span> */}
            {id ? <Heading label="Edit Template" variant="heading1" /> : <Heading label="Create Template" variant="heading1" />}
          </Can>
        </Col>
      </Row>
      {!id ?
        <Col md={6}>
          <SelectCustom
            value={templateCategory}
            options={surveycategories}
            onChange={(e: any) => setTemplateCategory(e)}
            saveOption={(e: any) => addSurveyCategory({ name: e })}
            variant="squared"
            placeholder={"Select Category"}
            addable={permission["SurveysAdmin"]}
          />
        </Col>
        : null
      }
      {templateCategory ?
        <ScrollableComponnet>
          <Col md={12}>
            <SurveyCreatorWidget
              json={surveytemplate?.survey ? surveyJson : json}
              setCompletedSurvey={setCompletedSurvey}
            />
          </Col>
        </ScrollableComponnet>
        :
        null
      }
    </Row>
  );
}

export default Surveys;