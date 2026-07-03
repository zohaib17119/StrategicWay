import { useEffect, useState } from 'react';
import { Col, Row } from 'react-bootstrap';
import ScoreCards from '../Admin/AdminHome/Components/ScoreCards';
import Heading from 'src/components/common/Heading';
import { useAppSelector } from 'src/store';
import { useDashboard } from 'src/hooks/form/useDashboard';
import { DashboardTypeEnums } from 'src/enums/businessStatus';
import SkeletonLoading from 'src/components/SkeletonLoading';
import DashboardAnalyzeLoader from 'src/components/SkeltonLoaders/DashboardAnalyzeLoader/DashboardAnalyzeLoader';
import { useRobiAi } from 'src/hooks/useRobiAi';
import { useNavigate } from 'react-router-dom';
import Styles from './styles.module.scss';
import { IoChevronBack } from 'react-icons/io5';
import RobiDataAnalyze from '../Admin/AdminHome/Components/RobiAnalyze';
import SpeedoMeterChartEmployee from '../Admin/AdminHome/Components/SpeedoMeterGraphEmployee';
import SpeedoMeterChartCustomer from '../Admin/AdminHome/Components/SpeedoMeterGraphCustomer';
import SpeedoMeterChartRCM from '../Admin/AdminHome/Components/SpeedoMeterGraphRCM';
import SpeedoMeterChartSportIQ from '../Admin/AdminHome/Components/SpeedoMeterGraphSportIQ';
import { useAuth } from 'src/hooks/useAuth';

const DashboardAnalysis = () => {
  const selectedDashboard = useAppSelector((state) => state.auth.selectedDashboard);
  const { permission, user } = useAuth();
  const { store: { eNPS, NPS, status }, getAlleNPS, getAllNPS, getAnalyzeResults } = useDashboard();
  const { robiQuery, setRobiQuery, start_date, end_date, facility_name } = useRobiAi();
  const navigate = useNavigate();
  const [speedoMeterYear, setSpeedoMeterYear] = useState(new Date().getFullYear());
  const [showScoreCards, setShowScoreCards] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [robiAnalysis, setRobiAnalysis] = useState({
    cultureScorecard: '',
    nps: '',
    conclusion: '',
    analysis: '',
    donutChartAnalysis: '',
    lineGraphAnalysis: ''
  });

  const fetchDashboardAnalysis = async () => {
    try {
      setLoading(true);
      setError(null);

      // Get the API response directly from getAnalyzeResults
      const response = await getAnalyzeResults({
        query: robiQuery || "Provide a general analysis of my data",
        businessId: user.businessId,
        userId: user._id,
        dashboardType: DashboardTypeEnums[selectedDashboard],
        // @ts-ignore
        filters: DashboardTypeEnums[selectedDashboard] == "RCM" ? {
          start_date: start_date,
          end_date: end_date,
          facility_name: typeof facility_name == "string" ? facility_name : facility_name?.value
        } : null
      });

      const data = response?.payload?.data || response;

      if (!data) {
        throw new Error('Analysis failed to load');
      }

      // Update state using the response data directly
      setRobiAnalysis({
        cultureScorecard: data?.cultureScorecard || `No culture scorecard data is available at the moment on your (${DashboardTypeEnums[selectedDashboard]}) Dashboard. `,
        nps: data?.nps || `No NPS/ENPS data available at the moment on your (${DashboardTypeEnums[selectedDashboard]}) Dashboard.`,
        conclusion: data?.conclusion || data?.query_response || `No analysis is available at the moment on your (${DashboardTypeEnums[selectedDashboard]}) Dashboard.`,
        analysis: data?.analysis || data?.query_response || `No analysis is available at the moment on your (${DashboardTypeEnums[selectedDashboard]}) Dashboard.`,
        donutChartAnalysis: data?.donutChartAnalysis || data?.query_response || `No analysis is available at the moment on your (${DashboardTypeEnums[selectedDashboard]}) Dashboard.`,
        lineGraphAnalysis: data?.lineGraphAnalysis || data?.query_response || `No analysis is available at the moment on your (${DashboardTypeEnums[selectedDashboard]}) Dashboard.`
      });
    } catch (err) {
      console.error("Error fetching analysis:", err);
      setError(err.message || 'An error occurred while fetching analysis');
      setRobiAnalysis({
        cultureScorecard: 'Unable to load culture scorecard',
        nps: 'Unable to load NPS data',
        conclusion: 'Analysis unavailable due to an error',
        analysis: 'Analysis unavailable due to an error',
        donutChartAnalysis: 'Analysis unavailable due to an error',
        lineGraphAnalysis: 'Analysis unavailable due to an error',
      });
    } finally {
      setRobiQuery('');
      setLoading(false);
    }
  };

  useEffect(() => {
    if (selectedDashboard === "Customer NPS") {
      getAllNPS({ year: speedoMeterYear });
    } else if (selectedDashboard === "Employer NPS") {
      getAlleNPS({ year: null });
    } else {
      getAlleNPS({ year: null });
    }
  }, [eNPS?.eNpsScore, NPS?.NpsScore, selectedDashboard, speedoMeterYear]);

  useEffect(() => {
    fetchDashboardAnalysis();
  }, []);

  const handleBackClick = () => {
    navigate('/');
  };

  const renderAnalysisSection = (title, content, isLoading) => (
    <SkeletonLoading
      loaded={!isLoading}
      loader={<DashboardAnalyzeLoader />}
    >
      <div className={Styles.analysisSection}>
        <Heading
          label={title}
          variant="heading4"
          className="graphik-semibold f24 c-primary mt-2 mb-2"
        />
        {error && <p className={Styles.errorMessage}>{error}</p>}
        <p className={Styles.analysisContent}>{content}</p>
      </div>
    </SkeletonLoading>
  );

  return (
    <div className={Styles.dashboardContainer}>
      {!loading && (
        <span className="f20 cursor-pointer" onClick={() => handleBackClick()}>
          <IoChevronBack /> Back to home
        </span>
      )}
      <div className={Styles.robiContainer}>
        <Row className={Styles.headerRow}>
          <Col md={12}>
            <RobiDataAnalyze buttonText="Re-Analyze Data" fetchDashboardAnalysis={fetchDashboardAnalysis} analysisLoader={loading} />
          </Col>
        </Row>
      </div>

      <Row className={Styles.analysisGrid}>
        <Col lg={12} className={Styles.conclusionCol}>
          {renderAnalysisSection(
            "Conclusion",
            selectedDashboard !== "RCM Dashboard" ? robiAnalysis.conclusion : robiAnalysis.analysis,
            loading || status === "pending"
          )}
        </Col>

        {/* SpeedoMeterChart Row */}
        <Col lg={12}>
          <Row className={Styles.componentRow}>
            {selectedDashboard === "Employer NPS" && permission['employerNetPromoterScore'] ?
              <Col lg={12} xl={5} >
                <SpeedoMeterChartEmployee
                  setSpeedoMeterYear={setSpeedoMeterYear}
                  SpeedoMeterYear={speedoMeterYear}
                  selectedDashboard={selectedDashboard}
                />
              </Col>
              : selectedDashboard === "Customer NPS" && permission['NetPromoterScore'] ?
                <Col lg={12} xl={5} >
                  <SpeedoMeterChartCustomer
                    setSpeedoMeterYear={setSpeedoMeterYear}
                    SpeedoMeterYear={speedoMeterYear}
                    selectedDashboard={selectedDashboard}
                  />
                </Col>
                : selectedDashboard === "RCM Dashboard" ?
                  <Col lg={12} xl={5} >
                    <SpeedoMeterChartRCM
                      setSpeedoMeterYear={setSpeedoMeterYear}
                      SpeedoMeterYear={speedoMeterYear}
                      selectedDashboard={selectedDashboard}
                    />
                  </Col>
                  : selectedDashboard === "Sports IQ" ?
                    <Col lg={12} xl={5} >
                      <SpeedoMeterChartSportIQ
                        setSpeedoMeterYear={setSpeedoMeterYear}
                        SpeedoMeterYear={speedoMeterYear}
                        selectedDashboard={selectedDashboard}
                      />
                    </Col>
                    : null}
            <Col lg={12} xl={7}>
              {renderAnalysisSection(
                `${selectedDashboard === "Employer NPS" ? "EMPLOYER NET PROMOTER SCORE" :
                  selectedDashboard === "Sports IQ" ? "SPORT TEAM IQ" :
                    selectedDashboard === "RCM Dashboard" ? "RECONCILIATION STATUS" :
                      "NET PROMOTER SCORE"
                }`,
                selectedDashboard !== "RCM Dashboard" ? robiAnalysis.nps : robiAnalysis.donutChartAnalysis,
                loading || status === "pending"
              )}
            </Col>
          </Row>
        </Col>

        {/* ScoreCards Row */}
        <Col lg={12} className={Styles.scoreCardCol}>
          <Row className={Styles.componentRow}>
            <ScoreCards
              setShow={setShowScoreCards}
              show={showScoreCards}
              selectedDashboard={selectedDashboard}
            />
            <Col lg={12} xl={5}>
              {renderAnalysisSection(
                `${selectedDashboard === "Employer NPS" ? "CULTURE SCORECARD" :
                  selectedDashboard === "Sports IQ" ? "SCORECARD" :
                    selectedDashboard === "RCM Dashboard" ? "DISCREPANCY DETAILS" :
                      "CULTURE SCORECARD"
                }`,
                selectedDashboard !== "RCM Dashboard" ? robiAnalysis.cultureScorecard : robiAnalysis.lineGraphAnalysis,
                loading || status === "pending"
              )}
            </Col>
          </Row>
        </Col>
      </Row>
    </div>
  );
};

export default DashboardAnalysis;