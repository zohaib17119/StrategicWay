import { lazy, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Col, Row } from "react-bootstrap";
import { AppDispatch } from "src/store";
import Loading from "src/components/Loading";
import {
  openJobFetchAction,
  salaryFrequencyFetchAction,
} from "src/store/apps/global";
import "./CareerSite.css";
import DudaCard from "src/components/DudaCard";
const UploadLoader = lazy(() => import("src/components/UploadLoader"));
import { useCareerSite } from "src/hooks/form/useCareerSite";

const CareerSite = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const store = useSelector((state: any) => state.recruitment);
  const [loaderState, setLoaderState] = useState(true)
  const {
    formState: { errors },
  } = useForm({
    defaultValues: {
      jobId: "",
      applicantId: "",
      applicantEmail: "",
      startDate: "",
      salary: "",
      salaryRateId: "",
      offerExpires: "",
    },
  });
  const [loading, setLoading] = useState("idle");
  useEffect(() => {
    dispatch(openJobFetchAction(dispatch));
    dispatch(salaryFrequencyFetchAction(dispatch));
  }, []);
  const { store: { templates } } = useCareerSite(null)

  useEffect(() => {
  }, [])

  return (
    <>
      {/* @ts-ignore */}
      <Loading
        loaded={store.status === "pending" || loading == "pending" ? false : true}
      >
        <Row>
          <p style={{ margin: '20px 0px' }}>Choose a template to start building your site.</p>
          <Row className="w-100" style={{height:"calc(100vh - 207px)",overflowY:"auto"}} >
            {templates.length > 0 ? templates.map((item: any) => {
              return <Col xm={12} sm={12} md={6} lg={4} >
                <DudaCard
                  template_img={item.thumbnail_url}
                  template_name={item.template_name}
                  template_PC={item.desktop_thumbnail_url}
                  template_mobile={item?.mobile_thumbnail_url}
                  template_tablet={item.tablet_thumbnail_url}
                  template_preview={item.preview_url}
                  navigate_to_start_create_site={() => {
                    navigate("/career/careersite/create-site", { state: { item: item, } });
                  }}
                  buttonName1="Start Building"
                  buttonName2="Preview"
                />
              </Col>
            }) : loaderState ? <UploadLoader text="Loading all templates" /> : <p style={{ textAlign: 'center' }}>No record</p>}
          </Row>
        </Row>
      </Loading>
    </>
  );
};


export default CareerSite;
