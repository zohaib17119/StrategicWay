import { Col } from 'react-bootstrap';
import RecruitingLayout from '../RecruitingLayout';
import SportsRecruitingLayout from '../SportsRecruitingLayout/SportsRecruitingLayout';
import { useAppSelector } from 'src/store';
import { useLocation, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

const SwitchRecruitingDropdown = () => {
  const selectedRecruitingDashboard = useAppSelector((state) => state.auth.selectedRecruitingDashboard);
  const navigate = useNavigate()
  const location = useLocation();

  useEffect(() => {
    if (selectedRecruitingDashboard === "Sports") {
      if (!location.pathname.includes("/sports-recruiting")) {
        navigate("/sports-recruiting/dashboard");
      }
    } else {
      if (!location.pathname.includes("/recruiting")) {
        navigate("/recruiting/dashboard");
      }
    }
  }, [selectedRecruitingDashboard]);

  return (

    <>
      <Col>
        {/* @ts-ignore */}
        {selectedRecruitingDashboard === 'Employee' ? (
          <RecruitingLayout />
        ) : (
          <SportsRecruitingLayout />
        )}
      </Col>
    </>
  );
};

export default SwitchRecruitingDropdown;
