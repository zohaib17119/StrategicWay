import { useState, useEffect, useRef } from "react";
import { Col, Row } from "react-bootstrap";
import Styles from "./styles.module.scss";
import { useSportsRecruitment } from "src/hooks/form/useSportsRecruitment";
import DraftsTable from "src/pages/SportsRecruiting/Draft/Components/RecruitmentDraftTable/DraftsTable";
import { useAppSelector } from "src/store";
import Search from "src/components/common/Search";

const Draft = () => {
  
  const selectedSports = useAppSelector((state) => state.auth.selectedSports);
  const [searchText, setSearchText] = useState("");
  const isFirstRender = useRef(true);

  const {
    store: { recruitmentDarft, status },
    getRecruitmentSportsDarft,
  } = useSportsRecruitment();
  
  const fetchTasks = async () => {
    await getRecruitmentSportsDarft(selectedSports,`search=${searchText ?? ""}`);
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
      value: "All Eligible Prospects",
      label: "All Eligible Prospects",
    },
    {
      _id: "2",
      value: "Robi's Top 10",
      label: "Robi's Top 10",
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

  const Stats_SubCategories2 = [
    {
      _id: "1",
      value: "All Divisions",
      label: "All Divisions",
    },
    {
      _id: "2",
      value: "NCAA",
      label: "NCAA",
    },
    {
      _id: "3",
      value: "Minor League",
      label: "Minor League",
    },
    {
      _id: "4",
      value: "International",
      label: "International",
    },
  ];
  const [selectedScoreCategory, setSelectedScoreCategory] = useState(
    Stats_Categories[0]
  );
  const [scoreSubCategory1, setScoreSubCategory1] = useState(
    Stats_SubCategories1[0]
  );
  const [scoreSubCategory2, setScoreSubCategory2] = useState(
    Stats_SubCategories2[0]
  );

  return (
    <div className={Styles.draftMain}>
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
            />
            <CustomSelect
              select_list={Stats_SubCategories2}
              selectedItem={scoreSubCategory2}
              setSelectedItem={setScoreSubCategory2}
              customClass={"CustomByDropDown"}
              iconColor="black"
            /> */}
          </div>
        </Col>
        <Col md={6}>
          <Search
            placeholder="Search By Player"
            icon={true}
            variant="search1"
            iconColor="primary"
            onChange={handleChange}
          />
        </Col>
        <Col className="mt-4">
          <DraftsTable title="Draft" navigatePlayerTo="/roster/player-prospect" data={recruitmentDarft} status={status} />
        </Col>
      </Row>
    </div>
  );
};

export default Draft;
