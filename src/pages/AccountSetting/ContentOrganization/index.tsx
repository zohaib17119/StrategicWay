import { useEffect, useState } from "react";
import { Row, Col, Tabs, Tab } from "react-bootstrap";
import Styles from "./styles.module.scss";
import { useSearchParams } from "react-router-dom";
import SurveyTab from "./SurveyTab"
import LearningTab from "./LearningTab";
import { useLearningCategory } from "src/hooks/form/useLearningCategory";
import { useSurveyCategory } from "src/hooks/form/useSurveyCategory";
import { checkpermissionFunction } from "src/utils/checkpermissionFunction";
import { useAuth } from "src/hooks/useAuth";
import IconButton from "src/components/common/IconButton";
import { FaLock } from "react-icons/fa6";

const ContentOrganization = () => {
  const [params, setParams] = useSearchParams();
  const activeTab = params.get("tab");
  const { permission, user } = useAuth();

  const { getLearningCategoryWithCourses, store: { learningcategorieswithcourses } } = useLearningCategory()
  const { getSurveyCategoryWithTemplates, store: { surveycategoriestemplates } } = useSurveyCategory()

  const [activeKey, setActiveKey] = useState("surveys");
  const [listItems, setListItems] = useState([
    { id: 'item1', content: 'Survey Template 1' },
    { id: 'item2', content: 'Survey Name Here 2' },
    { id: 'item3', content: 'Survey Template 3' },
    { id: 'item4', content: 'Survey Name Here 4' },
  ]);

  useEffect(() => {
    if (!activeTab) return;
    setActiveKey(activeTab);
  }, [activeTab]);

  const onDragEnd = (result) => {
    if (!result.destination) return;

    const reorderedItems = Array.from(listItems);
    const [removedItem] = reorderedItems.splice(result.source.index, 1);
    reorderedItems.splice(result.destination.index, 0, removedItem);

    setListItems(reorderedItems);
  };

  useEffect(() => {
    getLearningCategoryWithCourses()
    getSurveyCategoryWithTemplates()
  }, [])
  const checkPermissionForSurveyCategories = checkpermissionFunction(permission, "SurveysAdmin", user?.role_code)
  const checkPermissionForModulesCategories = checkpermissionFunction(permission, "learningAdmin", user?.role_code)

  return (
    <>
      <Row>
        <Col md={12}>
          <Tabs
            defaultActiveKey={activeTab}
            activeKey={activeKey}
            id="uncontrolled-tab-example"
            className={`${Styles.surveytab} contentOrganizationTab`}
            onSelect={(e) => setParams(`tab=${e}`)}
          >
            {
              checkPermissionForSurveyCategories === "show" ? (
                <Tab eventKey="surveys" title="Surveys">
                  <SurveyTab surveycategories={surveycategoriestemplates} />
                </Tab>
              ) : (
                checkPermissionForSurveyCategories === "lock" ? (
                  <Tab
                    title={
                      <div className="d-inline-flex align-items-center">
                        <IconButton
                          icon={<div style={{ marginBottom: '10px' }} className="user-offline-opacity2 c-gray f20 graphik-semibold">
                            <span>Surveys</span>
                            <FaLock className="ms-2 mb-2" />
                          </div>}
                          content="Upgrade to get access"
                          customClass={`${Styles.cultureditbtn} lockGlobalBtn p-0 bg-transparent border-0`}
                          tooltipPlacement="top"
                        />
                      </div>
                    }
                  >
                  </Tab>
                ) : null
              )
            }

            {
              checkPermissionForModulesCategories === "show" ? (
                <Tab eventKey="learning-modules" title="Learning Module">
                  <LearningTab learningcategories={learningcategorieswithcourses} />
                </Tab>
              ) : (
                checkPermissionForModulesCategories === "lock" ? (
                  <Tab
                    title={
                      <div className="d-inline-flex align-items-center">
                        <IconButton
                          icon={<div style={{ marginBottom: '10px' }} className="user-offline-opacity2 c-gray f20 graphik-semibold">
                            <span>Learning Module</span>
                            <FaLock className="ms-2 mb-2" />
                          </div>}
                          content="Upgrade to get access"
                          customClass={`${Styles.cultureditbtn} lockGlobalBtn p-0 bg-transparent border-0`}
                          tooltipPlacement="top"
                        />
                      </div>
                    }
                  >
                  </Tab>
                ) : null
              )
            }
          </Tabs>
        </Col>
      </Row>
    </>
  );
};

export default ContentOrganization;