import { lazy, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { Col, Row } from "react-bootstrap";
import { AppDispatch } from "src/store";
import {
  openJobFetchAction,
  salaryFrequencyFetchAction,
} from "src/store/apps/global";
import "./CareerSite.css";
import axios from "axios";
import cookies from "src/utils/cookies";
import DudaCard from "src/components/DudaCard";
const UploadLoader = lazy(() => import("src/components/UploadLoader"));

const GetAllSites = () => {
  const dispatch = useDispatch<AppDispatch>();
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
  const [loaderState, setLoaderState] = useState(true)
  const [allTemplates, setAllTemplates] = useState([])

  useEffect(() => {
    dispatch(openJobFetchAction(dispatch));
    dispatch(salaryFrequencyFetchAction(dispatch));
  }, []);

  const getAllDudaTemplates = async () => {
    try {
      const storedToken = cookies.get("accessToken");
      const response = await axios.get('http://localhost:5000/api/v1/career-site/builder/get-all-sites', {
        headers: {
          'Authorization': storedToken ? `Bearer ${storedToken}` : null,
        }
      })
      if ('allSites' in response.data.data) {
        setAllTemplates([...response.data.data.allSites])
      }
      setLoaderState(false)
    } catch (error) {
      console.log('error from....', error)
    }
  }

  useEffect(() => {
    getAllDudaTemplates()
  }, [])

  return (
    <>
      <Row className="w-100 px-5">
        <p style={{ margin: '20px 0px' }}>Your created sites.</p>
        {allTemplates.length > 0 ? allTemplates.map((item: any) => {
          return <Col xm={12} sm={12} md={6} lg={4} >
            <div style={{ maxWidth: '300px', margin: '0 auto' }}>
              <DudaCard
                template_img={item.thumbnail_url}
                template_name={item.site_domain}
                template_PC={item.thumbnail_url}
                template_mobile={item?.thumbnail_url}
                template_tablet={item.thumbnail_url}
                template_preview={item.preview_site_url}
                navigate_to_start_create_site={() => {
                  const link = {
                    edit_site_url: item.edit_site_url
                  };
                  window.open(link.edit_site_url, '_blank');
                }}
                buttonName1="Edit"
                buttonName2={item.publish_status === 'PUBLISHED' ? 'Publish' : 'Un Publish'}
              />
            </div>
          </Col>
        }) : loaderState ? <UploadLoader text="Loading Sites" /> : <p style={{ textAlign: 'center' }}>No record</p>}
      </Row>
    </>
  );
};

const customStylesSelect = {
  control: (provided, state) => ({
    ...provided,
    background: "#fff",
    minHeight: "30px",
    height: "30px",
    boxShadow: state.isFocused ? null : null,
  }),

  valueContainer: (provided, state) => ({
    ...provided,
    height: "30px",
    padding: "0 6px",
  }),

  input: (provided, state) => ({
    ...provided,
    margin: "0px",
  }),
  indicatorSeparator: (state) => ({
    display: "none",
  }),
  indicatorsContainer: (provided, state) => ({
    ...provided,
    height: "30px",
  }),
};

export default GetAllSites;
