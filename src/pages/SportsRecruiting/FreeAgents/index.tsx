import { useState, useEffect, useRef } from "react";
import { Col, Row } from "react-bootstrap";
import Styles from "./styles.module.scss";
import { useSportsRecruitment } from "src/hooks/form/useSportsRecruitment";
import RecruitingFreeAgentsTable from "src/pages/SportsRecruiting/FreeAgents/Components/RecruitingFreeAgentsTable/FreeAgentsTable";
import { useAppSelector } from "src/store";
import Search from "src/components/common/Search";

const FreeAgents = () => {
  
  const selectedSports = useAppSelector((state) => state.auth.selectedSports);
  const [searchText, setSearchText] = useState("");
  const isFirstRender = useRef(true);

  const {
    store: { recruitmentFreeAgents, status },
    getRecruitmentSportsFreeAgents,
  } = useSportsRecruitment();

  const fetchTasks = async () => {
    await getRecruitmentSportsFreeAgents(selectedSports,`search=${searchText ?? ""}`);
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
  const Stats_Categories = [
    {
      _id: "1",
      value: "All Players",
      label: "All Players",
    },
    {
      _id: "2",
      value: "Robi's Top 5",
      label: "Robi's Top 5",
    },
  ];
  const Stats_SubCategories1 = [
    {
      _id: "1",
      value: "2024",
      label: "2024",
    },
    {
      _id: "2",
      value: "2025",
      label: "2025",
    },
    {
      _id: "3",
      value: "2026",
      label: "2026",
    },
    {
      _id: "4",
      value: "2027",
      label: "2027",
    },
    {
      _id: "5",
      value: "2028",
      label: "2028",
    },
  ];

  return (
    <div className={Styles.freeAgentsMain}>
      <Row className="d-flex align-items-center justify-content-between">
        <Col md={6}>
          <div
            className={`py-3 d-flex align-items-center justify-content-start`}
          >
            {/* <CustomSelect
              select_list={Stats_Categories}
              selectedItem={selectedScoreCategory}
              setSelectedItem={setSelectedScoreCategory}
              customClass={"CustomByDropDown"}
              iconColor="black"
            />
            <CustomSelect
              select_list={Stats_SubCategories1}
              selectedItem={scoreSubCategory1}
              setSelectedItem={setScoreSubCategory1}
              customClass={"CustomByDropDown"}
              iconColor="black"
            /> */}
          </div>
        </Col>
        <Col md={6} onClick={handleChange}>
          <Search
            placeholder="Search By Player"
            icon={true}
            variant="search1"
            iconColor="primary"
          />
        </Col>
        <Col className="mt-4">
          <RecruitingFreeAgentsTable
            title="Available"
            data={recruitmentFreeAgents}
            navigatePlayerTo="/roster/player-prospect"
            status={status}
          />
        </Col>
      </Row>
    </div>
  );
};

export default FreeAgents;
