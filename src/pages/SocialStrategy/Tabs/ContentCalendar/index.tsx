import { useState, useEffect, useMemo, useRef } from "react";
import { useNavigate } from 'react-router-dom';
import { Col, Row } from "react-bootstrap";
import { FaFacebook, FaInstagram, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import CustomCalendar from "src/components/CustomCalendar";
import { useSocialStrategy } from "src/hooks/form/useSocialStrategy";
import { 
  processCampaignsForCalendar, 
  fetchCampaignsWithLoading, 
  createCampaignQueryParams 
} from "src/utils/SocialMediaFunc";
import Styles from "./styles.module.scss";

import Heading from 'src/components/common/Heading';
import Button from 'src/components/common/Button'

const socialFilters = [
  { id: 'all', icon: null, label: 'All Platforms' },
  { id: 'linkedin', icon: <FaLinkedin />, label: 'LinkedIn' },
  { id: 'instagram', icon: <FaInstagram />, label: 'Instagram' },
  { id: 'facebook', icon: <FaFacebook />, label: 'Facebook' },
  { id: 'twitter', icon: <FaXTwitter />, label: 'Twitter' },
];

const LoadingSpinner = () => (
  <div className="d-flex justify-content-center align-items-center py-5">
    <div className="spinner-border text-primary" role="status">
      <span className="visually-hidden">Loading...</span>
    </div>
  </div>
);

const EmptyState = ({ onCreateCampaign }) => (
  <div className="text-center py-5">
    <h5 className="text-muted mb-3">No campaigns found</h5>
    <p className="text-muted mb-4">Create your first campaign to see it on the calendar</p>
    <Button
      label="Create Campaign"
      variant="filled"
      color="primary"
      size="medium"
      onClick={onCreateCampaign}
    />
  </div>
);

const ContentCalendar = () => {
  const navigate = useNavigate();
  const [selectedPlatformFilter, setSelectedPlatformFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(false);
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [error, setError] = useState(null);
  const hasInitialFetch = useRef(false);

  // Use the social strategy hook
  const { getAllSocialCampaign, store: { socialCampagins, status } } = useSocialStrategy(null);

  // Navigation handler
  const navigateToCreateCampaign = () => {
    navigate('/social-strategy-engine/execution');
  };

  // Initial data fetch
  useEffect(() => {
    const fetchInitialData = async () => {
      if (hasInitialFetch.current || isLoading) return;
      
      hasInitialFetch.current = true;
      setError(null);
      
      try {
        const params = createCampaignQueryParams('all');
        await fetchCampaignsWithLoading(getAllSocialCampaign, params, setIsInitialLoading);
      } catch (error) {
        setError('Failed to load campaigns. Please try again.');
        console.error("Error fetching initial campaigns:", error);
      }
    };

    fetchInitialData();
  }, [getAllSocialCampaign]);

  // Process campaigns for calendar display
  const processedCampaigns = useMemo(() => {
    return processCampaignsForCalendar(socialCampagins, selectedPlatformFilter);
  }, [socialCampagins, selectedPlatformFilter]);

  // Handle date range selection for calendar
  const getCampaignsOfSelectedDate = async (startDate, endDate) => {
    if (isLoading) return;
    
    setError(null);
    
    try {
      const params = createCampaignQueryParams(selectedPlatformFilter);
      await fetchCampaignsWithLoading(getAllSocialCampaign, params, setIsLoading);
    } catch (error) {
      setError('Failed to load campaigns for selected date range.');
      console.error("Error fetching campaigns for date range:", error);
    }
  };

  // Handle platform filter change
  const handlePlatformFilter = async (platformId) => {
    if (isLoading || platformId === selectedPlatformFilter) return;
    
    setSelectedPlatformFilter(platformId);
    setError(null);

    try {
      const params = createCampaignQueryParams(platformId);
      await fetchCampaignsWithLoading(getAllSocialCampaign, params, setIsLoading);
    } catch (error) {
      setError('Failed to filter campaigns. Please try again.');
      console.error("Error filtering campaigns:", error);
    }
  };

  // Render platform filter button
  const renderFilterButton = (item) => (
    <div
      key={item.id}
      className={`cursor-pointer rounded d-flex align-items-center justify-content-center ${
        isLoading ? 'opacity-50' : ''
      }`}
      onClick={() => !isLoading && handlePlatformFilter(item.id)}
      title={item.label}
      style={{
        backgroundColor: selectedPlatformFilter === item.id ? '#000' : 'transparent',
        color: selectedPlatformFilter === item.id ? '#fff' : '#333',
        border: '1px solid #ddd',
        minWidth: '40px',
        minHeight: '40px',
        cursor: isLoading ? 'not-allowed' : 'pointer'
      }}
    >
      {item.id === 'all' ? (
        <span style={{ fontSize: '12px', fontWeight: '500' }}>All</span>
      ) : (
        item.icon
      )}
    </div>
  );

  // Show initial loading state
  if (isInitialLoading) {
    return (
      <section>
        <Row>
          <Col sm={12}>
            <Heading customClasses="f40" label="Upcoming Campaigns" />
            <LoadingSpinner />
          </Col>
        </Row>
      </section>
    );
  }

  return (
    <section>
      <Row>
        <Col sm={12} md={12} lg={12} xl={12}>
          <Heading variant="heading1"  label="Upcoming Campaigns" />
          <section>
            <h2 className="f14 graphik-reg my-2">
              Showing: <span className="fw-bold text-capitalize">
                {selectedPlatformFilter === 'all' ? 'All' : selectedPlatformFilter} Upcoming Campaigns.
              </span>
            </h2>
          </section>
        </Col>
      </Row>

      <div className="d-flex justify-content-between align-items-center flex-wrap my-3">
        {/* Social Platform Filters */}
        <div className={`${Styles.SocialIconsFilter} d-flex align-items-center gap-2`}>
          <span>Filter:</span>
          {socialFilters.map(renderFilterButton)}
          {isLoading && (
            <div className="spinner-border spinner-border-sm ms-2" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          )}
        </div>

        {/* Create Campaign Button */}
        <div>
          <Button
            label="Create new Campaign"
            variant="filled"
            color="primary"
            size="medium"
            onClick={navigateToCreateCampaign}
            disabled={isLoading}
          />
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="alert alert-danger mb-3" role="alert">
          {error}
        </div>
      )}

      {/* Calendar View */}
      <div className="calendar_view scrollbar-none position-relative">
        {isLoading && (
          <div 
            className="position-absolute top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
            style={{ 
              backgroundColor: 'rgba(255, 255, 255, 0.8)', 
              zIndex: 10,
              minHeight: '400px'
            }}
          >
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        )}
        
        {processedCampaigns.length > 0 ? (
          <CustomCalendar
            events={processedCampaigns}
            getScheduleInterview={getCampaignsOfSelectedDate}
            autoheight={true}
          />
        ) : !isLoading ? (
          <EmptyState onCreateCampaign={navigateToCreateCampaign} />
        ) : null}
      </div>
    </section>
  );
};

export default ContentCalendar;