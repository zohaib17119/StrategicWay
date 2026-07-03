import { useState, useEffect, useRef } from "react";
import { Col, Row } from "react-bootstrap";
import Styles from "./styles.module.scss";
import CustomSelect from "src/pages/Admin/AdminHome/Components/CustomSelect";
import { useSportsRecruitment } from "src/hooks/form/useSportsRecruitment";
import ScoutingTable from "./Components/RecruitmentScoutingTable/ScoutingTable";
import { useAppSelector } from "src/store";
import Search from "src/components/common/Search";
import Button from "src/components/common/Button";

const Stats_Categories = [
  { _id: "1", value: false, label: "All Reports" }, // Empty default value
  { _id: "2", value: true, label: "My Favorites" },
];

const Stats_SubCategories1 = [
  { _id: "1", value: "", label: "Position" }, // Empty default value
  { _id: "2", value: "PG", label: "PG" },
  { _id: "3", value: "SG", label: "SG" },
  { _id: "4", value: "C", label: "C" },
  { _id: "5", value: "SF", label: "SF" },
  { _id: "6", value: "PF", label: "PF" },
];

const ScoutingReports = () => {
  const selectedSports = useAppSelector((state) => state.auth.selectedSports);
  const {
    store: { recruitmentScouting, status },
    getRecruitmentSportsScouting,
  } = useSportsRecruitment();

  const [searchText, setSearchText] = useState("");
  const [selectedScoreCategory, setSelectedScoreCategory] = useState(
    Stats_Categories[0]
  );
  const [scoreSubCategory1, setScoreSubCategory1] = useState(
    Stats_SubCategories1[0]
  );
  const isFirstRender = useRef(true);

  // Helper to build query string dynamically
  const buildQueryString = () => {
    const queryParams = {
      search: searchText || undefined, // Include only if not empty
      favorite: selectedScoreCategory.value || undefined,
      position: scoreSubCategory1.value || undefined,
    };
    return Object.entries(queryParams)
      .filter(([_, value]) => value !== undefined) // Exclude undefined values
      .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
      .join("&");
  };

  const fetchTasks = async () => {
    const query = buildQueryString();
    await getRecruitmentSportsScouting(selectedSports, query);
  };

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const delay = setTimeout(fetchTasks, 1200); // Debounce for search
    return () => clearTimeout(delay);
  }, [searchText, selectedScoreCategory, scoreSubCategory1]);

  useEffect(() => {
    fetchTasks();
  }, [selectedSports]);

  const handleSearchChange = (e: any) => {
    setSearchText(e.target.value);
  };

  const handleResetFilters = () => {
    setSelectedScoreCategory(Stats_Categories[0]);
    setScoreSubCategory1(Stats_SubCategories1[0]);
    setSearchText("");
    fetchTasks(); // Ensure immediate API call on reset
  };

  return (
    <div className={Styles.scoutingReportsMain}>
      <Row className="d-flex align-items-center justify-content-between">
        <Col md={6}>
          <div className={`py-3 d-flex align-items-center justify-content-start`}>
            <CustomSelect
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
          </div>
          <Button variant="transparent" label="Reset Filters" onClick={handleResetFilters}/>
        </Col>
        <Col md={6}>
          <Search
            placeholder="Search By Player"
            icon={true}
            variant="search1"
            iconColor="primary"
            onChange={handleSearchChange}
          />
        </Col>
        <Col className="mt-4">
          <ScoutingTable
            title="Scouting Index"
            navigatePlayerTo="/roster/player-prospect"
            data={recruitmentScouting}
            status={status}
          />
        </Col>
      </Row>
    </div>
  );
};

export default ScoutingReports;
