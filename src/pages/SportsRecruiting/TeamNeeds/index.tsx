import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Col, Row } from "react-bootstrap";
import Button from 'src/components/common/Button'
import Styles from "./styles.module.scss";
import { IoAddOutline } from "react-icons/io5";
import { useSportsRecruitment } from "src/hooks/form/useSportsRecruitment";
import TeamNeedsTable from "src/pages/SportsRecruiting/TeamNeeds/Components/TeamNeedsTable/TeamNeedsTable";
import { useAppSelector } from "src/store";
import Search from "src/components/common/Search";
import { useAuth } from "src/hooks/useAuth";

const TeamNeeds = () => {

  const navigate = useNavigate();
  const navigateAddJobApplication = (e) => {
    e?.preventDefault();
    navigate("/sports-recruiting/team-needs/add-position");
  };
  const { permission, user, } = useAuth();

  const selectedSports = useAppSelector((state) => state.auth.selectedSports);
  const [searchText, setSearchText] = useState("");
  const isFirstRender = useRef(true);


  const {
    store: { recruitmentTeamNeeds, status },
    getRecruitmentSportsTeamNeeds,
  } = useSportsRecruitment();

  const fetchTasks = async () => {
    await getRecruitmentSportsTeamNeeds(`search=${searchText ?? ""}`);
  };

  useEffect(() => {
    fetchTasks()
  }, [selectedSports]);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const delay = setTimeout(() => {
      fetchTasks()
    }, 1200);
    return () => clearTimeout(delay);
  }, [searchText]);

  const handleChange = (e: any) => {
    const searchValue = e?.target?.value;
    setSearchText(searchValue);
  }
  return (
    <div className={Styles.teamNeedsMain}>
      <Row className="d-flex align-items-center justify-content-between">
        <Col md={6} className="">
          {permission["recruitmentAdmin"] ? (
            <Button
              variant="filled"
              label="Add a Position"
              color="primary"
              size="medium"
              type="button"
              icon={<IoAddOutline />}
              onClick={navigateAddJobApplication}
            />
          ) : null}
        </Col>
        <Col md={6}>
          <Search
            placeholder="Search Position"
            icon={true}
            variant="search1"
            iconColor="primary"
            onChange={handleChange}
          />
        </Col>
        <Col className="mt-4">
          <TeamNeedsTable
            title="Open Position"
            data={recruitmentTeamNeeds}
            navigatePlayerTo="/sports-recruiting/team-needs/add-position/position-preview"
            status={status}
          />
        </Col>
      </Row>
    </div>
  );
};

export default TeamNeeds;
