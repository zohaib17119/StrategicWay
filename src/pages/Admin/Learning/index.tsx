import { lazy, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useCourse } from "src/hooks/form/useCourse";
import Heading from 'src/components/common/Heading';
import { Tab, Tabs } from "react-bootstrap";
import ModulesTab from "./TabsComponents/Modules";
import Analytics from "./TabsComponents/Analytics";
import Reports from "./TabsComponents/Reports";

function AdminLearning() {
  const [param, setParam] = useSearchParams()
  const type = param.get('type') || "MODULES"
  const [aiCourses, setAiCourses] = useState([]);
  const [privateCourses, setPrivateCourses] = useState([]);

  // @ts-ignore
  const { getCourses, } = useCourse(null)

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const aiRes = await getCourses(`?page=1&limit=10&type=AI`);
        if (aiRes?.payload?.data?.items) {setAiCourses(aiRes.payload.data.items);}
        const privateRes = await getCourses(`?page=1&limit=10&type=PRIVATE`);
        if (privateRes?.payload?.data?.items) {setPrivateCourses(privateRes.payload.data.items);}
      } catch (error) {
        console.error("Error fetching courses:", error);
      }
    };
    fetchCourses();
  }, []);
  

  return (
    <>
      <div className="my-4">
        <Heading label={"Learning"} variant="heading1" className="graphik-medium" />
      </div>
      <Tabs
        defaultActiveKey={"MODULES"}
        transition={false}
        activeKey={type}
        className="LearningAdmin-Navigation-Tab"
        onSelect={(key) => setParam({ type: key })}
      >
        <Tab eventKey="MODULES" title="Modules" >
          <ModulesTab aiCourses={aiCourses} privateCourses={privateCourses} />
        </Tab>
        <Tab eventKey="ANALYTICS" title="Analytics" >
          <Analytics />
        </Tab>
        <Tab eventKey="REPORTS" title="Reports" >
          <Reports />
        </Tab>
      </Tabs>

    </>
  );
}

export default AdminLearning;
